import { poolsterJsonRefs } from '../_poolster_json_refs.js'
/* eslint-disable no-alert, no-console */

import type { Options, RequestResult, ResponseResult } from '../../.poolster/client.js'
import type { ReplayWebhookDeliveryOptions, ReplayWebhookDeliveryResponses } from '../../models/webhooks/ReplayWebhookDelivery.js'
import { client, resolveResponse } from '../../.poolster/client.js'

/**
 * {@link /webhooks/:id/deliveries/:delivery_id/replay}
 */
export function replayWebhookDelivery<ThrowOnError extends boolean = true>(
  options: Options<ReplayWebhookDeliveryOptions, ThrowOnError>,
): Promise<ResponseResult<RequestResult<ReplayWebhookDeliveryResponses, ThrowOnError>, ThrowOnError>> {
  const { client: request = client, ...config } = options
  const throwOnError = (config.throwOnError ?? true) as ThrowOnError

  return resolveResponse(
    request({
      method: 'POST',
      url: '/webhooks/{id}/deliveries/{delivery_id}/replay',
      security: [[{ id: 'bearerAuth', type: 'http', scheme: 'bearer' }], [{ id: 'xApiKey', type: 'apiKey', name: 'x-api-key', in: 'header' }]],
      jsonPlan: { lossless: false, refs: poolsterJsonRefs, requests: {}, responses: {"200":{"application/json":{"nullable":false,"ref":"WebhookDeliveryResponse"}},"401":{"application/json":{"nullable":false,"ref":"WebhookApiError"}},"403":{"application/json":{"nullable":false,"ref":"WebhookApiError"}},"404":{"application/json":{"nullable":false,"ref":"WebhookApiError"}},"409":{"application/json":{"nullable":false,"ref":"WebhookApiError"}},"413":{"application/json":{"nullable":false,"ref":"WebhookApiError"}},"422":{"application/json":{"nullable":false,"ref":"WebhookApiError"}},"503":{"application/json":{"nullable":false,"ref":"WebhookApiError"}}} },
      ...config,
      throwOnError,
    }) as Promise<RequestResult<ReplayWebhookDeliveryResponses, ThrowOnError>>,
    throwOnError,
  )
}
