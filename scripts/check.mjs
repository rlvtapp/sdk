import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
const root = new URL('../', import.meta.url);
const read = path => JSON.parse(readFileSync(new URL(path, root), 'utf8'));
const spec = read('specs/openapi.json');
const languages = ['typescript', 'python', 'go', 'rust', 'java', 'csharp', 'php', 'elixir', 'ruby'];
const manifests = { typescript: 'package.json', python: 'pyproject.toml', go: 'go.mod', rust: 'Cargo.toml', java: 'pom.xml', php: 'composer.json', elixir: 'mix.exs', ruby: null, csharp: null };
const methods = new Set(['get', 'post', 'put', 'patch', 'delete', 'head', 'options', 'trace']);
const ids = new Set();
for (const [path, item] of Object.entries(spec.paths)) {
  assert.match(path, /^\/(crm|email|schedule|webhooks|pages|blocks)(\/|$)/, `Unexpected public route: ${path}`);
  for (const [method, operation] of Object.entries(item)) {
    if (!methods.has(method)) continue;
    assert.ok(operation.operationId, `${method} ${path} needs an operationId`);
    assert.ok(!ids.has(operation.operationId), `Duplicate operationId: ${operation.operationId}`);
    ids.add(operation.operationId);
  }
}
const recipe = read('poolster.json');
assert.equal(recipe.output.path, './packages');
assert.equal(recipe.openapi.input, './specs/openapi.json');
assert.equal(recipe.openapi.paths, undefined, 'Combined SDK must include the entire contract');
assert.deepEqual(recipe.packages.filter(pkg => pkg.language !== 'mock').map(pkg => pkg.language).sort(), [...languages].sort());
for (const pkg of recipe.packages) {
  assert.ok(existsSync(new URL(`packages/${pkg.path}/README.md`, root)), `Missing ${pkg.path}`);
  const manifest = manifests[pkg.language];
  if (manifest) assert.ok(existsSync(new URL(`packages/${pkg.path}/${manifest}`, root)), `Missing ${manifest}`);
}
const lock = read('packages/.poolster/generation.lock.json');
const expected = Object.entries(spec.paths).flatMap(([path, item]) => Object.keys(item)
  .filter(method => methods.has(method)).map(method => `${method.toUpperCase()} ${path}`));
assert.deepEqual([...lock.api.operations].sort(), expected.sort(), 'Combined SDK is missing operations');
for (const product of ['crm', 'email']) {
  assert.ok(lock.api.operations.some(operation => operation.includes(`/${product}/`)));
}
// Webhook events are schemas (scripts/webhook-events.mjs), never callable paths.
assert.equal(spec.webhooks, undefined, 'Import the contract with npm run spec:import');
const events = spec.components.schemas.WebhookEventType?.enum ?? [];
assert.ok(events.length > 0, 'Missing webhook event types');
for (const type of events) {
  const ref = spec.components.schemas.AnyWebhookEvent.discriminator.mapping[type];
  assert.ok(spec.components.schemas[ref.split('/').pop()], `Missing schema for ${type}`);
}
console.log(`Combined contract: ${ids.size} operations, ${events.length} webhook events, ${languages.length} SDK packages plus shared mock server`);
const ts = read('packages/typescript/package.json');
for (const entry of ['react-query', 'vue-query']) {
  assert.ok(ts.exports[`./${entry}`]);
  assert.equal(ts.peerDependenciesMeta[`@tanstack/${entry}`].optional, true);
  assert.equal(ts.dependencies?.[`@tanstack/${entry}`], undefined);
}
assert.ok(recipe.packages.some(pkg => pkg.language === 'mock'));
for (const entry of ['mocks', 'fixtures', 'cypress']) assert.ok(ts.exports[`./${entry}`]);
for (const dependency of ['msw', '@faker-js/faker']) {
  assert.equal(ts.peerDependenciesMeta[dependency].optional, true);
  assert.equal(ts.dependencies?.[dependency], undefined);
}
