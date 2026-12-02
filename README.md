# Relevate SDK

Official [Relevate](https://relevate.app) SDKs for the whole public API (Email,
CRM, Schedule, Pages and Webhooks), with typed webhook events and a signature
verifier. One package per language, generated with
[Poolster](https://github.com/rlvtapp/poolster) from the public OpenAPI
contract.

```sh
npm install @relevate/sdk
```

The TypeScript SDK is published to npm as `@relevate/sdk`; this repository
prepares **0.3.0** (see [Upgrading from 0.2](#upgrading-from-02)). The other
languages are generated and checked here at the same version; their registry
publishing isn't set up yet.

## Quick start

```ts
import { Relevate } from '@relevate/sdk'

const relevate = new Relevate({
  baseUrl: 'https://api.relevate.app',
  apiKey: process.env.RELEVATE_API_KEY, // sent as `Authorization: Bearer …`
})

const email = await relevate.email.sends.send({
  headers: { 'Idempotency-Key': 'welcome-42' },
  body: {
    from: 'Acme <hello@acme.com>',
    to: 'customer@example.com',
    subject: 'Welcome',
    html: '<p>Glad you are here.</p>',
  },
})
```

Each call takes one object with `path`, `query`, `body` and `headers`, as the
API reference names them, and returns the response body: for most endpoints
`{ api_version, data }`. A failed request
throws `ApiError` with `status` and the error `body`; requests that are safe
to repeat are retried with backoff (`retry: false` turns that off). Set
`headers: { 'Relevate-Version': '2026-10-27' }` on the client to pin an API
version.

A key works only for what it was made for: an Email key acts on its project,
a CRM, Schedule or Pages key on its product, a **Manage webhooks** key on the
workspace's webhooks. Keys are made in **Workspace settings → API keys**; see
[API keys](https://relevate.app/docs/developers/api-keys).

## What's in it

Calls are grouped by product, then by the API reference's sections:
`relevate.<product>.<section>.<action>()`.

| Product | Sections | For example |
| --- | --- | --- |
| `email` | `sends`, `templates`, `contacts`, `topics`, `campaigns`, `inboxes`, `inbound`, `suppressions`, `configuration` (domains, senders), `events`, `usage`, `apiKeys` | `email.sends.send`, `email.templates.render`, `email.campaigns.schedule`, `email.inboxes.replyToInbound` |
| `crm` | `objects`, `records`, `lists`, `notes`, `tasks` | `crm.objects.listRecords`, `crm.objects.upsertRecord`, `crm.lists.createEntry`, `crm.records.createTask` |
| `schedule` | `bookings`, `eventTypes`, `hosts`, `schedules`, `slots`, notifications | `schedule.bookings.list`, `schedule.bookings.cancel`, `schedule.eventTypes.issuePrivateLink` |
| `pages`, `blocks` | `pages.comments` | `pages.create`, `pages.search`, `pages.getMarkdown`, `pages.comments.list`, `blocks.appendChildren` |
| `webhooks` | | `webhooks.create`, `webhooks.listDeliveries`, `webhooks.replayDelivery`, `webhooks.rotateSecret` |

Every endpoint is in the [API reference](https://relevate.app/docs/api-reference).

### Email: templates and campaigns

```ts
// A published template, by id or alias, with nested variables.
await relevate.email.sends.send({
  headers: { 'Idempotency-Key': 'order-A-1' },
  body: {
    to: 'customer@example.com',
    template: { id: 'order-shipped', variables: { order: { number: 'A-1', total: 42 } } },
  },
})

// Campaigns (a key with the marketing scope): a draft from a published
// marketing template, sent for review. A teammate approves it in Relevate;
// then it can be sent or scheduled.
const { data: campaign } = await relevate.email.campaigns.create({
  body: { name: 'December newsletter', template_id: 'newsletter', topic_id: 'topic_…', audience: { type: 'all_eligible' } },
})
await relevate.email.campaigns.requestReview({ path: { campaign_id: campaign.id } })
// Once approved:
await relevate.email.campaigns.schedule({ path: { campaign_id: campaign.id }, body: { at: '2026-12-10T09:00:00Z' } })
```

The template sets the subject; pass `from` when it has no sender, and leave
out inline `subject`, `html` and `text`.

### CRM

```ts
const company = await relevate.crm.objects.createRecord({
  path: { object: 'companies' },
  body: { display_name: 'Northwind', values: { domain: 'northwind.example' } },
})
```

### Schedule

```ts
const upcoming = await relevate.schedule.bookings.list({
  query: { period: 'upcoming', limit: 20 },
})
```

### Pages

The Pages API follows Notion's paths and objects.

```ts
const { data: page } = await relevate.pages.create({
  headers: { 'Idempotency-Key': 'release-notes-12' },
  body: { parent: { type: 'workspace', workspace: true }, markdown: '# Release notes\n\nWhat changed this week.' },
})
const markdown = await relevate.pages.getMarkdown({ path: { page_id: page.id } })
```

## Webhooks

Manage the workspace's webhooks with a **Manage webhooks** key (an Email
project's key manages only webhooks limited to its project):

```ts
const { data } = await relevate.webhooks.create({
  body: {
    url: 'https://example.com/relevate/webhooks',
    event_types: ['schedule.booking.created', 'crm.record.created'],
    filters: { 'crm.list': ['crm_list_…'] }, // optional, per product
  },
})
const secret = data.signing_secret // whsec_…, shown once: store it

// What reached your server, and sending one again.
const { data: deliveries } = await relevate.webhooks.listDeliveries({ path: { id: data.webhook.id } })
await relevate.webhooks.replayDelivery({ path: { id: data.webhook.id, delivery_id: deliveries[0].id } })

// A test of one of its events: the catalogue's sample, or your own data.
// It's marked "test": true, goes only to this webhook and is tried once.
await relevate.webhooks.sendTest({ path: { id: data.webhook.id }, body: { event_type: 'crm.record.created' } })
```

Every webhook is signed as [Standard Webhooks](https://www.standardwebhooks.com)
(`webhook-id`, `webhook-timestamp`, `webhook-signature`). Verify the raw body
before parsing it; the result is the event, typed by `type`:

```ts
import { verifyRelevateWebhook, WebhookVerificationError } from '@relevate/sdk'

// Express: app.post('/relevate/webhooks', express.raw({ type: 'application/json' }), …)
const event = await verifyRelevateWebhook(req.body, req.headers, process.env.RELEVATE_WEBHOOK_SECRET!)
switch (event.type) {
  case 'schedule.booking.created':
    console.log(event.data.booking_id)
    break
  case 'crm.record.created':
    console.log(event.data.record_id)
    break
}
```

It throws `WebhookVerificationError` for a bad signature or a timestamp more
than five minutes off. During a secret rotation pass both secrets. An event can
arrive more than once: dedupe on `webhook-id` (the event id). The 38 event
types are `WebhookEventType`; each has a model (`ScheduleBookingCreatedEvent`,
…) and `AnyWebhookEvent` is their union. Payloads are listed in the
[event catalogue](https://relevate.app/docs/developers/event-catalogue).

Signing secrets start with `whsec_`. A secret made before December 2026
(`rlvt_whsec_…`) works after rotating it, or as `whsec_` plus the same key in
standard base64.

## Other languages

Every language has the same operations, the event models and a verifier.
TypeScript nests sections (`relevate.email.sends.send`); the others group by
product (`client.email.send`):

```python
from relevate_sdk import Client
from relevate_sdk.webhooks import verify_webhook

client = Client("https://api.relevate.app", api_key=os.environ["RELEVATE_API_KEY"])
client.email.send(idempotency_key="welcome-42", body={"to": "customer@example.com", "template": {"id": "welcome"}})

event = verify_webhook(raw_body, request.headers, [os.environ["RELEVATE_WEBHOOK_SECRET"]])
```

| Language | Directory | Package | Webhook verifier |
| --- | --- | --- | --- |
| TypeScript (Fetch) | `packages/typescript/` | `@relevate/sdk` | `verifyRelevateWebhook` (typed), `verifyWebhook` |
| Python | `packages/python/` | `relevate-sdk` | `relevate_sdk.webhooks.verify_webhook`, `verify_and_decode` |
| Go | `packages/go/` | `github.com/rlvtapp/sdk/packages/go` | `VerifyWebhook`, `VerifyWebhookAndDecode[T]` |
| Rust | `packages/rust/` | `relevate-sdk` | `verify_webhook`, `verify_webhook_and_decode` |
| Java | `packages/java/` | `app.relevate.sdk` | `StandardWebhooks.verify`, `verifyAndDecode` |
| .NET | `packages/dotnet/` | `Relevate.Sdk` | `StandardWebhooks.Verify`, `VerifyAndDecode<T>` |
| PHP | `packages/php/` | `relevate/sdk` | `Relevate\Sdk\Webhooks::verify`, `verifyAndDecode` |
| Elixir | `packages/elixir/` | `relevate_sdk` | `RelevateSdk.Webhooks.verify`, `verify_and_decode` |
| Ruby | `packages/ruby/` | `relevate_sdk` | `RelevateSdk::Webhooks.verify`, `verify_and_decode` |

Each package's README and STYLE_GUIDE describe its native API.

## Upgrading from 0.2

0.3.0 follows the API as it is now:

- **Names**: calls are grouped by product, then section, with short names:
  `relevate.sends.sendEmail` is `relevate.email.sends.send`,
  `relevate.crm.createCrmRecord` is `relevate.crm.objects.createRecord`,
  `relevate.webhooks.listWebhookDeliveries` is `relevate.webhooks.listDeliveries`.
  The standalone functions (`sendEmail`, `createCrmRecord`) keep their names.

- **Webhooks** are one workspace resource, `client.webhooks`, for every
  product. The Email and Schedule webhook operations (`listEmailWebhooks`,
  `createScheduleWebhook`, their deliveries, replay and secret rotation) are
  gone; webhooks you had keep working and are listed there.
- **New**: Email campaigns (`campaigns`), topics (`topics`), inbox aliases
  (`email.inboxes.addAlias`), Pages (`pages`, `blocks`, `pages.comments`), the
  event models and webhook verifiers.
- **Schedule**: the public booking operations (`createScheduleBooking`,
  `listScheduleSlots`, `rescheduleScheduleBooking`, booking pages and feedback)
  and workflow operations are no longer in the public API.

## Generate

Use Node.js 22 or newer:

```sh
npm ci
npm run generate
npm run check
npm run build:typescript
npm run check:typescript
```

`poolster.json` generates all nine languages from `specs/openapi.json`, with no
product filters. Every SDK contains all 173 operations (CRM, Email, Schedule,
Webhooks and Pages) plus the 38 webhook event models and a webhook verifier. Poolster
0.5.2 is pinned in the root lockfile; TypeScript 5.9.3 is pinned in the repository development dependencies.

## API source

`specs/openapi.json` is a committed snapshot of the combined public OpenAPI
3.1 document. The public Relevate API contract is the source of truth.
To refresh the snapshot, download the public API contract and import it:

```sh
curl --fail --silent --show-error "$RELEVATE_API_URL/openapi.json" \
  --output /tmp/relevate-openapi.json
npm run spec:import -- /tmp/relevate-openapi.json
npm run generate
```

Set `RELEVATE_API_URL` to your Relevate API origin. CI uses the committed
snapshot so generation does not depend on a changing live API.

## Generated output and validation

Commit generated code for review. `scripts/generate.mjs` generates in a clean
staging directory using Poolster 0.5.2, then applies the maintained npm
manifest overlay from `scripts/typescript-package.json` and the hand-written
TypeScript module from `scripts/typescript-custom.ts` (`custom/index.ts`). Do not edit generated
packages directly. Generation bookkeeping under `packages/.poolster` records
machine-specific paths and is ignored; the runtime and package release metadata
inside each SDK are tracked.

CI checks deterministic regeneration, coverage of both products, TypeScript
builds, Go compilation, and Python distribution builds. Other languages need
ecosystem build and runtime validation before release.

## Releases

The TypeScript SDK publishes to npm as `@relevate/sdk`. Versions are selected
by `poolster.json` (`openapi.version` and TypeScript `release.version`), then
regenerated into the native package manifest and delivery metadata. Other
language packages are generated and validated but their registry publishing is
not configured by the npm workflow.

After merging a checked version, push `typescript-vVERSION`. The
`poolster-sdk-release.yml` workflow regenerates and tests that exact tag without
publishing credentials, retains the checked package, then waits for the protected
`release` environment before publishing through npm OIDC. A manual dispatch with
the same existing tag retries a release; existing versions succeed only when the
packed artifact integrity matches. Stable versions use `latest`, prereleases use
`next`. The workflow also verifies installation from public npm.

Configure npm trusted publishing for package `@relevate/sdk`, GitHub organization
`rlvtapp`, repository `sdk`, workflow filename `poolster-sdk-release.yml`, and
environment `release`. Allow direct publish. A new package requires an initial
maintainer publication to establish ownership before this trust can be configured.
No long-lived npm token is required by the workflow.

### Generate CI/CD files

```sh
npm run sdk:ci:preview             # inspect proposed files without writing
npm run generate -- --ci          # regenerate SDKs and stage CI/CD setup
npm run generate -- --ci --dry-run
npm run sdk:ci:sync               # refresh an existing scaffold
```

These commands use Poolster's `sdk init`/`sdk sync` with the pinned generator and
stage destination helpers, SDK checks, Release Please, and publishing workflows
under `.poolster/sdk-repository-setup/`. They also emit a source generation
workflow. Review setup before installing it: the repository's maintained npm
release workflow includes its combined contract and runtime checks. Scaffolding
refuses to overwrite edited files; merge intentional updates manually. App
credentials, registry trust, and GitHub environment protection require account
configuration, rather than generated files.

Go releases require subdirectory tags such as `packages/go/v0.1.0`.
Swift generation is deferred for now.

## TypeScript framework integrations

The TypeScript package includes separate TanStack React Query and Vue Query
exports. The core SDK does not require either framework. Install the chosen
integration and its framework in your application:

```sh
npm install @relevate/sdk @tanstack/react-query react
# Or: npm install @relevate/sdk @tanstack/vue-query vue
```

Use the hooks inside the framework's configured query provider:

```ts
import { Relevate } from '@relevate/sdk'
import { useListCrmObjects } from '@relevate/sdk/react-query'
// Vue applications use '@relevate/sdk/vue-query'.

const sdk = new Relevate({ baseUrl: 'https://your-api.example' })
// Configure the client's credentials for your application.
// Inside a React component or Vue setup function:
const result = useListCrmObjects({ client: sdk.transport })
```

Frameworks and TanStack packages are optional peer dependencies. Generation
also corrects hook-name collisions and Vue declaration annotations, and adds
Node-compatible ESM specifiers. Package export checks confirm the core SDK
loads without frameworks and both integrations resolve after compilation.

## Mocking and fixtures

The SDK includes optional testing layers for both CRM and Email:

| Layer | Location / export | Purpose |
| --- | --- | --- |
| MSW | `@relevate/sdk/mocks` | In-process request interception with contract-derived success bodies and statuses |
| Faker | `@relevate/sdk/fixtures` | Schema-shaped fixture factories |
| Cypress | `@relevate/sdk/cypress` | API smoke-test scaffold for a configured test server |
| Shared HTTP mock | `packages/mock-server/` | Docker mock usable by every SDK language |
| Native HTTP mock | `npm run mock` | Local mock with dynamic responses and a request log, without Docker |

Install `msw` or `@faker-js/faker` in your test project when importing those
optional exports. Framework and mock dependencies are optional peers; all
TypeScript development dependencies live in its npm workspace package.

### In-process tests

```ts
import { setupServer } from 'msw/node'
import { http, HttpResponse, delay } from 'msw'
import { handlers } from '@relevate/sdk/mocks'
import { createContact } from '@relevate/sdk/fixtures'

const server = setupServer(...handlers)
server.listen({ onUnhandledRequest: 'error' })
const contact = createContact()

// Override selected endpoints for errors or latency.
server.use(http.get('*/v1/email/contacts', async () => {
  await delay(100)
  return HttpResponse.json({ code: 'rate_limited', message: 'Try later' }, {
    status: 429,
    headers: { 'Retry-After': '1' },
  })
}))
// Reset after each test; close the server after the suite.
server.resetHandlers()
server.close()
```

For browser development use MSW's `setupWorker` from `msw/browser` and generate
its service worker in your app's public directory. The same handlers work with
any SDK base URL.

### Shared HTTP mock

```sh
npm run mock
# Or:
cd packages/mock-server
docker compose up --build
```

Point any SDK at `http://127.0.0.1:4010`. The native server exposes
`/_poolster/health` and `/_poolster/requests`. Contract-owned `x-poolster-mock` scenarios
can describe conditional responses; the production snapshot currently has no
custom scenarios. Neither mock implements persistent CRM or delivery behavior.
Fixtures demonstrate contract shapes and are not guaranteed semantically valid
business records.

The generated Cypress scaffold requires real parameter values, request bodies,
and assertions before use. Run it only against a mock or test environment.
Cypress is a development dependency; its browser binary is not installed in CI.

Run `npm run check:mocks` after building to validate MSW success/error handling,
Faker object-array fixtures, and native mock requests through the SDK. Poolster emits native MSW handlers and Faker fixtures; the checks cover seeded
fixture generation, response decoding, errors and the native HTTP mock.
