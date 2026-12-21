import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { readFileSync } from 'node:fs';
import { text } from 'node:stream/consumers';
import { fileURLToPath } from 'node:url';
import { createReferenceServer, fixtureProfiles } from './server.mjs';

const root = fileURLToPath(new URL('../../..', import.meta.url));
const server = createReferenceServer();
server.listen(0, '127.0.0.1');
await once(server, 'listening');
try {
  const target = `http://127.0.0.1:${server.address().port}`;
  const profiles = fixtureProfiles().primary;
  const { roles } = JSON.parse(
    readFileSync(
      new URL(
        '../.evidence/delivery/release/interaction-map.json',
        import.meta.url,
      ),
      'utf8',
    ),
  );
  const role = roles.find((item) => item.entryRels.includes('ev:skus')).roleRef;
  const merchantRole = roles.find((item) =>
    item.entryRels.includes('ev:brands'),
  ).roleRef;
  const roleHeaders = (roleRef) => ({
    'x-evidence-role': roleRef,
    'x-evidence-actor': profiles[roleRef].actor,
  });
  const headers = roleHeaders(role);
  for (const [path, allowed, forbidden] of [
    ['/skus', role, merchantRole],
    ['/skus/tea', role, merchantRole],
    ['/brands', merchantRole, role],
    ['/brands/brand-demo', merchantRole, role],
    ['/consumers', merchantRole, role],
    ['/consumers/consumer-demo', merchantRole, role],
    ['/business-buyers', merchantRole, role],
    ['/business-buyers/buyer-demo', merchantRole, role],
  ]) {
    for (const method of ['GET', 'HEAD']) {
      const denied = await fetch(target + path, {
        method,
        headers: roleHeaders(forbidden),
      });
      assert.equal(
        denied.status,
        403,
        `${method} ${path} rejects ${forbidden}`,
      );
      if (method === 'GET') {
        assert.equal((await denied.json()).code, 'role.forbidden');
      } else {
        assert.equal(await denied.text(), '');
      }
      const accepted = await fetch(target + path, {
        method,
        headers: roleHeaders(allowed),
      });
      assert.equal(accepted.status, 200, `${method} ${path} allows ${allowed}`);
      assert.match(
        accepted.headers.get('content-type'),
        /application\/hal\+json/,
      );
      if (method === 'GET') {
        assert.equal((await accepted.json())._links.self.href, path);
      } else {
        assert.equal(await accepted.text(), '');
      }
    }
  }
  const rootResponse = await fetch(target, { headers });
  assert.match(
    rootResponse.headers.get('content-type'),
    /application\/hal\+json/,
  );
  const { _links } = await rootResponse.json();
  const directory = target + _links['ev:skus'].href;
  const first = await (await fetch(`${directory}?limit=1`, { headers })).json();
  assert.equal(first.total, 2);
  assert.equal(first._links.search.templated, true);
  assert.equal(first._embedded['ev:skus'][0]._links.collection.href, '/skus');
  const last = await (
    await fetch(target + first._links.next.href, { headers })
  ).json();
  assert.equal(last.offset, 1);
  assert.equal(last._links.prev.href, first._links.first.href);
  assert.equal(last._links.last.href, first._links.next.href);
  assert.equal(last._links.next, undefined);
  const patch = await fetch(directory, { headers, method: 'PATCH' });
  assert.equal(patch.status, 405);
  assert.equal(patch.headers.get('allow'), 'GET, HEAD, OPTIONS');
  assert.equal((await patch.json()).code, 'route.methodNotAllowed');
  const malformed = await fetch(`${directory}?offset=-1`, { headers });
  assert.equal(malformed.status, 400);
  assert.match(
    malformed.headers.get('content-type'),
    /application\/problem\+json/,
  );
  const plan = JSON.parse(
    readFileSync(
      new URL(
        '../.evidence/acceptance/evidence-acceptance.json',
        import.meta.url,
      ),
      'utf8',
    ),
  );
  assert.deepEqual(Object.keys(plan).sort(), ['data', 'kind', 'source']);
  assert.equal(plan.kind, 'AcceptancePlan');
  const { flows } = plan.data;
  const roleFor = (method, path) =>
    flows
      .filter(({ origin }) => origin === 'authored')
      .flatMap(({ steps }) => steps)
      .find(({ route }) => route.method === method && route.path === path)
      .actingRoleRef;
  const buyer = roleFor('POST', '/inquiries');
  const merchant = roleFor('POST', '/inquiries/{inquiryId}/initial-quotations');
  const send = (path, role, body) =>
    fetch(target + path, {
      method: body ? 'POST' : 'GET',
      headers: {
        'x-evidence-role': role,
        'x-evidence-actor': 'primary',
        'x-evidence-asof': '2026-01-01T00:00:00Z',
        'content-type': 'application/json',
      },
      body: body && JSON.stringify(body),
    });
  for (const amount of [2, 3]) {
    const reset = await send('/__reset', buyer, {});
    assert.equal(reset.status, 200);
    const expected = new Map();
    for (let index = 0; index < amount; index++) {
      const created = await send('/inquiries', buyer, {
        sku: 'tea',
        sku_id: 'tea',
        quantity: index + 1,
      });
      assert.equal(created.status, 201);
      const path = `${created.headers.get('location')}/initial-quotations`;
      const quote = await send(path, merchant, {
        unit_price_minor: 100 + index,
      });
      assert.equal(quote.status, 201);
      expected.set(path, (await quote.json()).id);
    }
    for (const [path, id] of expected) {
      const result = await send(path, buyer);
      assert.equal(result.status, 200);
      const body = await result.json();
      assert.equal(body.total, 1);
      assert.deepEqual(
        Object.values(body._embedded)
          .flat()
          .map((item) => item.id),
        [id],
      );
    }
  }
  assert.equal((await send('/__reset', buyer, {})).status, 200);
  const child = spawn(
    process.execPath,
    [
      'apps/cli/dist/cli.js',
      'test',
      '--workspace',
      'examples/multi-channel-retail',
      '--target',
      target,
      '--json',
    ],
    {
      cwd: root,
      stdio: ['ignore', 'pipe', 'inherit'],
      env: {
        ...process.env,
        EVIDENCE_ACCEPTANCE_AUTH_PROFILES: JSON.stringify(fixtureProfiles()),
      },
    },
  );
  const [[code, signal], stdout] = await Promise.all([
    once(child, 'close'),
    text(child.stdout),
  ]);
  const report = JSON.parse(stdout);
  const validation = report.suites?.[0]?.validation?.data;
  assert.equal(
    code,
    0,
    `Acceptance exited with ${code ?? signal}: ${report.error ?? validation?.conclusion}`,
  );
  assert.equal(report.passed, true);
  assert.equal(validation.conclusion, 'passed');
  assert.equal(validation.coverage.executed, validation.coverage.required);
  assert.equal(validation.coverage.passed, validation.coverage.required);
  const steps = report.suites.flatMap((suite) => suite.steps);
  assert.equal(flows.length, 110);
  assert.equal(steps.length, 1255);
  assert.deepEqual(
    new Set(steps.map(({ flow }) => flow)),
    new Set(flows.map(({ id }) => id)),
  );
  assert.ok(
    steps.every(
      ({ skipped, passed, driftIssues }) =>
        !skipped && passed && !driftIssues?.length,
    ),
  );
  const catalogChecks = flows.flatMap(({ steps }) => {
    const step = steps.at(-1);
    return step?.stepKind === 'domain_read' &&
      step.route.path.startsWith('/skus/')
      ? [step.status]
      : [];
  });
  assert.deepEqual(catalogChecks.sort(), [304, 401, 404, 405]);
  for (const [name, field, expected] of [
    ['cart-checkout#sign', 'basket_total_minor', 1800],
    ['cart-checkout#sign', 'selected_skus', ['tea', 'cup']],
    ['wholesale-order#sign', 'unit_price_minor', 950],
    ['wholesale-order#sign', 'sku', 'tea'],
  ]) {
    const step = steps.find((step) => step.name === name);
    const assertion = step?.assertions.find(
      ({ path }) => path === `jsonpath.$["${field}"]`,
    );
    const submitted = flows
      .filter(({ origin }) => origin === 'authored')
      .flatMap(({ steps }) => steps)
      .find(({ occurrenceId }) => occurrenceId === name);
    assert.deepEqual(
      submitted?.inputs[field],
      expected,
      `${name} submits ${field}`,
    );
    assert.deepEqual(assertion?.actual, expected, `${name} records ${field}`);
  }
  console.log(
    `PASS: multi-channel-retail (${flows.length} flows, ${steps.length} HTTP steps)`,
  );
} finally {
  await new Promise((resolve) => server.close(resolve));
}
