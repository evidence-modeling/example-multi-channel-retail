
const root = document.getElementById('reference');
const params = new URLSearchParams(location.search);
const openapi = JSON.parse(document.getElementById('openapi').textContent);
const slug = (value) => encodeURIComponent(value).replaceAll('~', '%7E').replaceAll('%', '~');
const tagSlug = ({ name }) => slug(name);
const operationSlug = ({ operationId, method, path }) =>
  'operation-' + slug(operationId ?? method + path);
const note = document.getElementById('publication');
if (params.get('version') === 'published') {
  note.hidden = false;
  note.textContent = '正在查看已发布版本。当前模型与此版本不同。';
}
// Start Scalar at its own route so it can expand a collapsed tag and render
// a lazy operation without waiting for either to appear in the sidebar DOM.
const operationId = params.get('operation');
if (operationId && !location.hash) {
  for (const pathItem of Object.values(openapi.paths ?? {})) {
    const operation = Object.values(pathItem).find((item) => item?.operationId === operationId);
    if (!operation) continue;
    const tag = operation.tags?.[0];
    const prefix = tag ? 'tag/' + tagSlug({ name: tag }) + '/' : '';
    history.replaceState(history.state, '', '#' + prefix + operationSlug({ operationId }));
    break;
  }
}
if (typeof globalThis.Scalar?.createApiReference !== 'function') {
  root.textContent = 'The local Scalar renderer could not be loaded.';
} else {
  Scalar.createApiReference(root, {
    content: openapi,
    hideTestRequestButton: true,
    hideClientButton: true,
    hideOpenInAiLinks: true,
    agent: { disabled: true },
    showDeveloperTools: 'never',
    telemetry: false,
    withDefaultFonts: false,
    generateTagSlug: tagSlug,
    generateOperationSlug: operationSlug,
  });
}

function keepLocal(event) {
  const link = event.target.closest?.('a[href]');
  if (link && !link.getAttribute('href').startsWith('#')) event.preventDefault();
}
document.addEventListener('click', keepLocal, true);
document.addEventListener('auxclick', keepLocal, true);
