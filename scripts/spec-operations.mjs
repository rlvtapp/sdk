import { readFileSync } from 'node:fs';
// How many operations the committed contract has: the generated SDK, mocks
// and fixtures each cover every one.
const spec = JSON.parse(readFileSync(new URL('../specs/openapi.json', import.meta.url), 'utf8'));
const methods = new Set(['get', 'post', 'put', 'patch', 'delete', 'head', 'options', 'trace']);
export const operationCount = Object.values(spec.paths).reduce(
  (total, item) => total + Object.keys(item).filter(method => methods.has(method)).length,
  0,
);
