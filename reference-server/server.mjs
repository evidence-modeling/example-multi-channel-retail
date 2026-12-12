import { createHash, randomUUID } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { fileURLToPath, pathToFileURL } from 'node:url';
import {
  httpSurface,
  sendProblem,
  serviceLink,
} from '../../../tools/examples/hal-http.mjs';

const surface = httpSurface(fileURLToPath(new URL('../', import.meta.url)));

const entities = new URL('../.evidence/model/entities/', import.meta.url);
const roles = new Map(
  readdirSync(entities)
    .filter((name) => name.startsWith('role-party--'))
    .map((name) => {
      const { key, id } = JSON.parse(
        readFileSync(new URL(name, entities), 'utf8'),
      );
      return [key.slice(5), id];
    }),
);
const online = ['shopper', 'online-merchant'];
const wholesale = ['wholesale-buyer', 'wholesale-merchant'];
const orderParties = ['purchaser', 'merchant'];
const catalog = new Map([
  ['tea', { id: 'tea', name: '绿茶', price_minor: 1200 }],
  ['cup', { id: 'cup', name: '茶杯', price_minor: 800 }],
]);
const singletonDirectory = (id, name) => new Map([[id, { id, name }]]);
const directories = new Map([
  ['skus', catalog],
  ['consumers', singletonDirectory('consumer-demo', '零售客户')],
  ['business-buyers', singletonDirectory('buyer-demo', '企业采购部')],
  ['brands', singletonDirectory('brand-demo', '示例品牌')],
]);
const obligations = {
  payment: { holder: 'merchant', obligor: 'purchaser' },
  shipment: { holder: 'purchaser', obligor: 'merchant', after: 'payment' },
  receipt: { holder: 'merchant', obligor: 'purchaser', after: 'shipment' },
  refund: { holder: 'purchaser', obligor: 'merchant' },
};
const hal = 'application/hal+json';
const link = (href) => ({ href });
const selfLinks = (path) => ({
  self: link(path),
  curies: [
    { name: 'ev', href: 'https://evidence.local/rels/{rel}', templated: true },
  ],
});
const day = 24 * 60 * 60 * 1000;
const isInt = (value) => Number.isSafeInteger(value) && value > 0;
const knownSku = (id) => catalog.has(id);
const skuList = (ids) =>
  Array.isArray(ids) &&
  ids.length > 0 &&
  new Set(ids).size === ids.length &&
  ids.every(knownSku);

export function fixtureProfiles() {
  return {
    primary: Object.fromEntries(
      [...roles.values()].map((id) => [id, { actor: `fixture:${id}` }]),
    ),
  };
}

class Rejection extends Error {
  constructor(status, code, field) {
    super(code);
    this.status = status;
    this.code = code;
    this.field = field;
  }
}
const reject = (status, code, field) => {
  throw new Rejection(status, code, field);
};
function send(res, status, body, headers = {}) {
  res.writeHead(status, { 'content-type': 'application/json', ...headers });
  res.end(JSON.stringify(body));
}
function read(req, res, body, cacheable = false) {
  const headers = {
    'content-type': hal,
    'cache-control': 'private, no-cache',
    vary: 'Accept',
  };
  if (cacheable) {
    headers.etag =
      '"' +
      createHash('sha256').update(JSON.stringify(body)).digest('hex') +
      '"';
    if (
      req.headers['if-match'] &&
      !['*', headers.etag].includes(req.headers['if-match'])
    )
      return sendProblem(res, 412, 'request.preconditionFailed');
    if (['*', headers.etag].includes(req.headers['if-none-match'])) {
      delete headers['content-type'];
      res.writeHead(304, { ...headers, Link: serviceLink });
      res.end();
      return;
    }
  }
  send(res, 200, body, headers);
}
function authorize(req, allowed) {
  const id = req.headers['x-evidence-role'];
  const actor = req.headers['x-evidence-actor'];
  // Bruno uses the primary actor when ownership checks are disabled.
  if (!id || (actor !== 'primary' && actor !== `fixture:${id}`))
    reject(401, 'auth.unauthenticated');
  const role = [...roles].find(([, value]) => id === value)?.[0];
  if (!role || (allowed.length && !allowed.includes(role)))
    reject(403, 'role.forbidden');
  return role;
}
async function inputs(req, required, optional = {}) {
  let raw = '';
  for await (const chunk of req) {
    raw += chunk.toString();
    if (raw.length > 16 * 1024) reject(400, 'request.malformed');
  }
  let body;
  try {
    body = raw ? JSON.parse(raw) : {};
  } catch {
    reject(400, 'request.malformed');
  }
  if (!body || Array.isArray(body) || typeof body !== 'object')
    reject(422, 'input.invalid');
  for (const key of Object.keys(body))
    if (!Object.hasOwn(required, key) && !Object.hasOwn(optional, key))
      reject(422, 'input.forbiddenField', key);
  for (const [key, validate] of Object.entries(required))
    if (!validate(body[key])) reject(422, 'input.invalid', key);
  for (const [key, validate] of Object.entries(optional))
    if (Object.hasOwn(body, key) && !validate(body[key]))
      reject(422, 'input.invalid', key);
  return body;
}

export function createReferenceServer() {
  const facts = new Map();
  const slots = new Map();
  function get(path) {
    const fact = facts.get(slots.get(path) ?? path);
    if (!fact) reject(404, 'resource.missing');
    return fact;
  }
  function state(fact, clock) {
    if (fact.closed) return 'completed';
    if (
      fact.kind === 'shipment-request' &&
      Date.parse(clock) > Date.parse(fact.values.expired_at)
    )
      return 'breached';
    return 'open';
  }
  function findInquiry(fact) {
    for (let node = fact; node; node = node.parent)
      if (node.kind === 'inquiry') return node;
  }
  function render(fact, role, clock) {
    const { path, kind, parent, order, values } = fact;
    const links = selfLinks(path);
    const afford = (rel, target, allowed, ready = true) => {
      if (role === allowed && ready) links[`ev:${rel}`] = link(target);
    };
    const addSubject = (ids) => {
      links['ev:subject'] = ids.map((id) => ({
        href: `/skus/${id}`,
        name: 'thing.sku',
      }));
    };
    if (kind === 'cart') {
      addSubject(values.selected_skus);
      afford(
        'sign-purchase-order',
        `${path}/purchase-orders`,
        'shopper',
        !slots.has(`${path}/purchase-orders`),
      );
    } else if (kind === 'inquiry') {
      addSubject([values.sku_id]);
      links['ev:proposals'] = {
        href: `${path}/initial-quotations`,
        name: 'proposal.initial-quotation',
      };
      afford(
        'propose-initial-quotation',
        `${path}/initial-quotations`,
        'wholesale-merchant',
      );
    } else if (kind === 'initial-quotation') {
      links['ev:rfp'] = link(parent.path);
      links['ev:rfps'] = {
        href: `${path}/counter-inquiries`,
        name: 'rfp.counter-inquiry',
      };
      afford(
        'open-counter-inquiry',
        `${path}/counter-inquiries`,
        'wholesale-buyer',
      );
    } else if (kind === 'counter-inquiry') {
      links['ev:proposal'] = link(parent.path);
      links['ev:proposals'] = {
        href: `${path}/final-quotations`,
        name: 'proposal.final-quotation',
      };
      afford(
        'propose-final-quotation',
        `${path}/final-quotations`,
        'wholesale-merchant',
      );
    } else if (kind === 'final-quotation') {
      links['ev:rfp'] = link(parent.path);
      afford(
        'sign-purchase-order',
        `${path}/purchase-orders`,
        'wholesale-buyer',
        !slots.has(`${path}/purchase-orders`),
      );
    } else if (kind === 'purchase-order') {
      if (parent) links['ev:proposal'] = link(parent.path);
      if (values.selected_skus || values.sku)
        addSubject(values.selected_skus ?? [values.sku]);
      afford(
        'request-payment',
        `${path}/payment`,
        'merchant',
        !slots.has(`${path}/payment`),
      );
    } else if (kind.endsWith('-request')) {
      const tag = kind.slice(0, -8);
      const status = state(fact, clock);
      links['ev:contract'] = link(order.path);
      if (tag === 'refund') links['ev:breached-request'] = link(parent.path);
      const confirmation = `${fact.entrance ?? path}/confirmation`;
      afford(
        `confirm-${tag}`,
        confirmation,
        obligations[tag].obligor,
        status === 'open',
      );
      if (slots.has(confirmation)) {
        links['ev:confirmations'] = [
          { href: confirmation, name: `confirmation.${tag}` },
        ];
        links['ev:result'] = link(slots.get(confirmation));
      }
      if (tag === 'shipment') {
        const refund = `${fact.entrance}/compensations/refund`;
        afford(
          'compensate-refund',
          refund,
          'purchaser',
          status === 'breached' && !slots.has(refund),
        );
        if (slots.has(refund)) {
          links['ev:remedy'] = [
            { href: slots.get(refund), name: 'request.refund' },
          ];
          links['ev:child-compensations-refund'] = link(refund);
        }
      }
      return {
        ...values,
        requestState: status,
        _links: surface.decorate(links),
      };
    } else if (kind.endsWith('-confirmation')) {
      links['ev:contract'] = link(order.path);
      links['ev:request'] = link(parent.path);
      if (kind === 'payment-confirmation')
        afford(
          'request-shipment',
          `${order.path}/shipment`,
          'purchaser',
          !slots.has(`${order.path}/shipment`),
        );
      if (kind === 'shipment-confirmation')
        afford(
          'request-receipt',
          `${order.path}/receipt`,
          'merchant',
          !slots.has(`${order.path}/receipt`),
        );
    }
    return { ...values, _links: surface.decorate(links) };
  }
  function record(res, role, clock, definition) {
    const id = randomUUID();
    const path = `/${definition.collection}/${id}`;
    const fact = { ...definition, path, values: { id, ...definition.values } };
    facts.set(path, fact);
    if (fact.slot) slots.set(fact.slot, path);
    send(res, 201, render(fact, role, clock), {
      'content-type': hal,
      location: path,
    });
  }
  const timed = (clock, body) => ({
    ...body,
    started_at: clock,
    expired_at: new Date(Date.parse(clock) + day)
      .toISOString()
      .replace('.000Z', 'Z'),
  });
  const roundWrites = {
    'inquiries/initial-quotations': ['initial-quotation', 'wholesale-merchant'],
    'initial-quotations/counter-inquiries': [
      'counter-inquiry',
      'wholesale-buyer',
    ],
    'counter-inquiries/final-quotations': [
      'final-quotation',
      'wholesale-merchant',
    ],
  };
  async function handle(req, res) {
    const path = new URL(req.url, 'http://localhost').pathname;
    if (path === '/__reset' && req.method === 'POST') {
      facts.clear();
      slots.clear();
      return send(res, 200, { ok: true });
    }
    if (path === '/__health') {
      send(res, 200, { ok: true });
      return;
    }
    if (!surface.prepare(req, res)) return;
    if (path === '/') {
      const role = authorize(req, []);
      return surface.root(res, roles.get(role));
    }
    const [, collection, id, child, fourth, fifth] = path.split('/');
    const clock = req.headers['x-evidence-asof'] ?? new Date().toISOString();
    if (!Number.isFinite(Date.parse(clock))) reject(422, 'input.invalid');
    if (req.method === 'GET' || req.method === 'HEAD') {
      const directory = directories.get(collection);
      if (directory && !child) {
        authorize(req, []);
        if (!id)
          return read(
            req,
            res,
            surface.page(
              req,
              [...directory.values()].map((value) => ({
                ...value,
                _links: surface.decorate(selfLinks(`${path}/${value.id}`)),
              })),
            ),
            true,
          );
        const value = directory.get(id);
        if (!value) reject(404, 'resource.missing');
        return read(
          req,
          res,
          { ...value, _links: surface.decorate(selfLinks(path)) },
          true,
        );
      }
      const channel =
        collection === 'carts'
          ? online
          : [
                'inquiries',
                'initial-quotations',
                'counter-inquiries',
                'final-quotations',
              ].includes(collection)
            ? wholesale
            : orderParties;
      const role = authorize(req, channel);
      if (surface.collectionOf(path)) {
        const parent = child ? get(`/${collection}/${id}`) : undefined;
        return read(
          req,
          res,
          surface.page(
            req,
            [...facts.values()]
              .filter(
                (fact) =>
                  fact.collection === (child ?? collection) &&
                  (!parent || fact.parent === parent),
              )
              .map((fact) => render(fact, role, clock)),
          ),
        );
      }
      if (child === 'purchase-orders') {
        const order = get(path);
        return read(req, res, {
          id: order.values.id,
          _links: selfLinks(order.path),
        });
      }
      const fact = get(path);
      return read(
        req,
        res,
        render(fact, role, clock),
        fact.kind.endsWith('-confirmation'),
      );
    }
    if (req.method !== 'POST') reject(404, 'resource.missing');
    if (path === '/carts') {
      const role = authorize(req, ['online-merchant']);
      const { sku_ids } = await inputs(req, { sku_ids: skuList });
      const subtotal = sku_ids.reduce(
        (sum, sku) => sum + catalog.get(sku).price_minor,
        0,
      );
      return record(res, role, clock, {
        kind: 'cart',
        collection,
        values: timed(clock, {
          sku_ids,
          selected_skus: sku_ids,
          basket_total_minor:
            sku_ids.length > 1 ? Math.round(subtotal * 0.9) : subtotal,
        }),
      });
    }
    if (path === '/inquiries') {
      const role = authorize(req, ['wholesale-buyer']);
      const body = await inputs(req, {
        sku: knownSku,
        sku_id: knownSku,
        quantity: isInt,
      });
      if (body.sku !== body.sku_id) reject(422, 'input.invalid');
      return record(res, role, clock, {
        kind: 'inquiry',
        collection,
        values: timed(clock, body),
      });
    }
    const round = roundWrites[`${collection}/${child}`];
    if (round) {
      const [kind, actor] = round;
      const role = authorize(req, [actor]);
      const body = await inputs(req, { unit_price_minor: isInt });
      const parent = get(`/${collection}/${id}`);
      if (Date.parse(clock) > Date.parse(parent.values.expired_at))
        reject(409, 'state.conflict');
      return record(res, role, clock, {
        kind,
        collection: child,
        values: timed(clock, body),
        parent,
      });
    }
    if (path === '/purchase-orders' || child === 'purchase-orders') {
      const cart = collection === 'carts';
      const direct = path === '/purchase-orders';
      if (!direct && !cart && collection !== 'final-quotations')
        reject(404, 'resource.missing');
      const role = authorize(
        req,
        direct ? orderParties : [cart ? 'shopper' : 'wholesale-buyer'],
      );
      let terms = await inputs(
        req,
        {},
        {
          ...(direct || cart ? { sku: knownSku, unit_price_minor: isInt } : {}),
          ...(direct || !cart
            ? { selected_skus: skuList, basket_total_minor: isInt }
            : {}),
        },
      );
      const parent = direct ? undefined : get(`/${collection}/${id}`);
      if (parent) {
        if (
          slots.has(path) ||
          Date.parse(clock) > Date.parse(parent.values.expired_at)
        )
          reject(409, 'state.conflict');
        terms = {
          ...terms,
          ...(cart
            ? {
                selected_skus: parent.values.selected_skus,
                basket_total_minor: parent.values.basket_total_minor,
              }
            : {
                sku: findInquiry(parent).values.sku,
                unit_price_minor: parent.values.unit_price_minor,
              }),
        };
      }
      return record(res, role, clock, {
        kind: 'purchase-order',
        collection: 'purchase-orders',
        slot: parent ? path : undefined,
        parent,
        values: { ...terms, signed_at: clock },
      });
    }
    const compensation =
      child === 'shipment' && fourth === 'compensations' && fifth === 'refund';
    const refundConfirmation =
      collection === 'refund-requests' && child === 'confirmation';
    const tag = refundConfirmation || compensation ? 'refund' : child;
    if (
      !Object.hasOwn(obligations, tag) ||
      (!refundConfirmation && collection !== 'purchase-orders')
    )
      reject(404, 'resource.missing');
    const confirming = refundConfirmation || fourth === 'confirmation';
    const { holder, obligor, after } = obligations[tag];
    const role = authorize(req, [confirming ? obligor : holder]);
    await inputs(req, {});
    if (slots.has(path)) reject(409, 'state.conflict');
    if (confirming) {
      const request = refundConfirmation
        ? get(`/refund-requests/${id}`)
        : get(path.replace(/\/confirmation$/u, ''));
      if (
        state(request, clock) !== 'open' ||
        Date.parse(clock) > Date.parse(request.values.expired_at)
      )
        reject(409, 'state.conflict');
      request.closed = true;
      return record(res, role, clock, {
        kind: `${tag}-confirmation`,
        collection: `${tag}-confirmations`,
        slot: path,
        order: request.order,
        parent: request,
        values: { confirmed_at: clock },
      });
    }
    const order = get(`/purchase-orders/${id}`);
    const parent = compensation ? get(`${order.path}/shipment`) : undefined;
    if (parent && state(parent, clock) !== 'breached')
      reject(409, 'state.conflict');
    if (after && !slots.has(`${order.path}/${after}/confirmation`))
      reject(409, 'state.conflict');
    // The refund confirmation is addressed by its canonical request ID.
    return record(res, role, clock, {
      kind: `${tag}-request`,
      collection: `${tag}-requests`,
      slot: path,
      order,
      parent,
      values: timed(clock, {}),
      entrance: compensation ? undefined : path,
    });
  }
  return createServer(async (req, res) => {
    try {
      await handle(req, res);
    } catch (error) {
      if (error instanceof Rejection || error.code === 'request.malformed')
        return sendProblem(res, error.status, error.code, {
          field: error.field,
        });
      console.error(error);
      sendProblem(res, 500, 'internal.error');
    }
  });
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  const server = createReferenceServer();
  server.listen(Number(process.env.PORT ?? 8080), '127.0.0.1', () => {
    console.log(
      `multi-channel-retail listening on http://127.0.0.1:${server.address().port}`,
    );
  });
}
