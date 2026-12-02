# Public API contract snapshot

`openapi.json` contains the combined public Relevate CRM, Email and Schedule contract.
The public API exposes this document at `GET /openapi.json`.

Import an updated JSON document with:

```sh
npm run spec:import -- /path/to/openapi.json
npm run generate
```

Generation is reproducible from the committed snapshot, the Poolster recipe,
and the locked generator dependency. CI does not fetch a live specification.

`npm run spec:import` prepares the document for Poolster 0.5
(`scripts/webhook-events.mjs`): the OpenAPI 3.1 `webhooks` section, which
Poolster would read as callable paths, becomes one `<Name>Event` schema per
event, a `WebhookEventType` enum and an `AnyWebhookEvent` union on `type`; and
schema examples are reduced to one plain `example`, which is what Poolster's
fixture generator accepts.

Snapshot generated on 2026-12-02 from the platform's `email-openapi` binary
(`cargo run --bin email-openapi` in `apps/email_delivery`) at the release that
added workspace webhooks: 173 operations and 38 webhook events.
