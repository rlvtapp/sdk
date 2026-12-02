// The TypeScript SDK's hand-written module (packages/typescript/custom/index.ts).
// Generation replaces the package, so this source is copied in by
// scripts/generate.mjs: edit it here, never in packages/.
import type { AnyWebhookEvent, WebhookEventType } from '../models/index.js'
import { verifyWebhook, type WebhookVerificationOptions } from '../webhooks.js'

/** One event, narrowed by its `type`. */
export type RelevateWebhookEvent<Type extends WebhookEventType = WebhookEventType> =
  Extract<AnyWebhookEvent, { type: Type }>

type RawBody = string | Uint8Array | ArrayBuffer
type HeaderSource = Headers | Readonly<Record<string, string | readonly string[] | undefined>>

function bytes(body: RawBody): Uint8Array {
  if (typeof body === 'string') return new TextEncoder().encode(body)
  return body instanceof Uint8Array ? body : new Uint8Array(body)
}

function isHeaders(source: HeaderSource): source is Headers {
  return typeof (source as Headers).get === 'function' && typeof (source as Headers).entries === 'function'
}

/** Only the Standard Webhooks headers; the verifier refuses repeated ones. */
function webhookHeaders(source: HeaderSource): Record<string, string> {
  const headers: Record<string, string> = {}
  const entries = isHeaders(source) ? [...source.entries()] : Object.entries(source)
  for (const [name, value] of entries) {
    if (!name.toLowerCase().startsWith('webhook-') || value === undefined) continue
    headers[name] = typeof value === 'string' ? value : value.join(' ')
  }
  return headers
}

/**
 * Checks a webhook from Relevate (its Standard Webhooks signature and time)
 * and returns the event, typed by `type`. Pass the exact raw body before any
 * JSON parsing, the request headers (a `Headers` or Node's plain object) and
 * your signing secret (`whsec_…`; during a rotation, both). Throws
 * WebhookVerificationError when it isn't from Relevate or is too old.
 * Dedupe on `webhook-id` (the event id): an event can arrive more than once.
 */
export async function verifyRelevateWebhook(
  rawBody: RawBody,
  headers: HeaderSource,
  secrets: string | readonly string[],
  options?: WebhookVerificationOptions,
): Promise<AnyWebhookEvent> {
  return (await verifyWebhook(
    bytes(rawBody),
    webhookHeaders(headers),
    typeof secrets === 'string' ? [secrets] : secrets,
    options,
  )) as AnyWebhookEvent
}
