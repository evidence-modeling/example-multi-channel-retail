import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { once } from 'node:events';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { createReferenceServer, fixtureProfiles } from './server.mjs';

const root = fileURLToPath(new URL('../../..', import.meta.url));
const server = createReferenceServer();
server.listen(0, '127.0.0.1');
await once(server, 'listening');
try {
  const target = `http://127.0.0.1:${server.address().port}`;
  const [role, { actor }] = Object.entries(fixtureProfiles().primary)[0];
  const headers = { 'x-evidence-role': role, 'x-evidence-actor': actor };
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
  const { stdout } = await promisify(execFile)(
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
      maxBuffer: 16 * 1024 * 1024,
      env: {
        ...process.env,
        EVIDENCE_ACCEPTANCE_AUTH_PROFILES: JSON.stringify(fixtureProfiles()),
      },
    },
  );
  const report = JSON.parse(stdout);
  assert.equal(report.passed, true);
  const steps = report.suites.flatMap((suite) => suite.steps);
  const { projection } = JSON.parse(
    readFileSync(
      new URL(
        '../.evidence/acceptance/evidence-acceptance.json',
        import.meta.url,
      ),
      'utf8',
    ),
  );
  assert.deepEqual(
    new Set(steps.map(({ flow }) => flow)),
    new Set(projection.flows.map(({ id }) => id)),
  );
  assert.ok(
    steps.every(
      ({ skipped, passed, driftIssues }) =>
        !skipped && passed && !driftIssues?.length,
    ),
  );
  const catalogChecks = projection.flows.flatMap(({ steps }) => {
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
    assert.deepEqual(assertion?.actual, expected, `${name} inherits ${field}`);
  }
  assert.ok(
    steps.some(
      (step) =>
        step.flow.endsWith('__input-forbidden-field-unit_price_minor') &&
        step.status === 422,
    ),
  );
  console.log(
    `PASS: multi-channel-retail (${projection.flows.length} flows, ${steps.length} HTTP steps)`,
  );
} catch (error) {
  if (error.stdout || error.stderr)
    console.error(error.stdout ?? '', error.stderr ?? '');
  throw error;
} finally {
  await new Promise((resolve) => server.close(resolve));
}
