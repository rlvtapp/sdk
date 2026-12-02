import { readFileSync, writeFileSync } from 'node:fs';
import { prepareForPoolster } from './webhook-events.mjs';
const source = process.argv[2];
if (!source) throw new Error('Usage: npm run spec:import -- /path/to/openapi.json');
const imported = JSON.parse(readFileSync(source, 'utf8'));
for (const product of ['crm', 'email']) {
  if (!Object.keys(imported.paths ?? {}).some(path => path.startsWith(`/${product}/`))) {
    throw new Error(`Contract has no ${product} paths`);
  }
}
if (!imported.openapi?.startsWith('3.')) throw new Error('Expected an OpenAPI 3 document');
const { document, events } = prepareForPoolster(imported);
writeFileSync(new URL('../specs/openapi.json', import.meta.url), JSON.stringify(document, null, 2) + '\n');
console.log(`Imported the combined contract with ${events.length} webhook event schemas. Run npm run generate.`);
