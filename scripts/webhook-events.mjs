// OpenAPI 3.1 `webhooks` (what Relevate POSTs to a customer's server) as
// ordinary schemas. Poolster 0.5 reads every `webhooks` entry as a callable
// path, so the import moves each event's request body into
// components.schemas instead: one `<Name>Event` per event type, a
// `WebhookEventType` enum and an `AnyWebhookEvent` union on `type`. Every
// SDK then gets typed event payloads; the hand-written verifier in each
// package's custom/ module returns them.

// Poolster 0.5's fixture (faker) generator takes one plain value as a
// schema's example: a JSON Schema `examples` array, or an object or array
// example, doesn't type-check in the generated fixtures. Keep the first plain
// example as OpenAPI's `example` and leave the rest to the API reference.
const plain = value => value === null || ['string', 'number', 'boolean'].includes(typeof value);
export function plainExamples(node) {
  if (Array.isArray(node)) return node.map(plainExamples);
  if (!node || typeof node !== 'object') return node;
  const result = {};
  for (const [key, value] of Object.entries(node)) {
    if (key === 'examples' && Array.isArray(value)) {
      if (value.length && plain(value[0]) && !('example' in node)) result.example = value[0];
    } else if (key === 'example' && !plain(value)) {
      continue;
    } else result[key] = plainExamples(value);
  }
  return result;
}

const words = type => type.split(/[._]/).filter(Boolean);
export const eventSchemaName = type =>
  words(type).map(word => word[0].toUpperCase() + word.slice(1)).join('') + 'Event';

export function moveWebhookEvents(document) {
  const events = Object.entries(document.webhooks ?? {});
  if (!events.length) return { document, events: [] };
  const schemas = (document.components ??= {}).schemas ??= {};
  const mapping = {};
  for (const [type, item] of events) {
    const operation = item.post;
    const schema = operation?.requestBody?.content?.['application/json']?.schema;
    if (!schema) throw new Error(`Webhook ${type} has no JSON body`);
    const name = eventSchemaName(type);
    if (schemas[name]) throw new Error(`Webhook schema ${name} collides with an API schema`);
    schemas[name] = {
      ...schema,
      title: name,
      description: [operation.summary, operation.description].filter(Boolean).join('\n\n'),
    };
    mapping[type] = `#/components/schemas/${name}`;
  }
  for (const name of ['WebhookEventType', 'AnyWebhookEvent']) {
    if (schemas[name]) throw new Error(`Schema ${name} already exists`);
  }
  schemas.WebhookEventType = {
    type: 'string',
    description: 'Every event type a webhook can receive.',
    enum: Object.keys(mapping),
  };
  schemas.AnyWebhookEvent = {
    description: 'Any event Relevate sends to a webhook, told apart by `type`.',
    oneOf: Object.values(mapping).map(ref => ({ $ref: ref })),
    discriminator: { propertyName: 'type', mapping },
  };
  const { webhooks: _moved, ...rest } = document;
  return { document: rest, events: Object.keys(mapping) };
}

/** Schemas only: request/response `examples` maps in operations are untouched. */
export function prepareForPoolster(document) {
  const moved = moveWebhookEvents(document);
  const schemas = moved.document.components?.schemas ?? {};
  for (const [name, schema] of Object.entries(schemas)) schemas[name] = plainExamples(schema);
  return moved;
}
