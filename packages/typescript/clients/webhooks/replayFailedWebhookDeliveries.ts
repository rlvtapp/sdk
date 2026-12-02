import { poolsterJsonRefs } from '../_poolster_json_refs.js'
/* eslint-disable no-alert, no-console */

import type { Options, RequestResult, ResponseResult } from '../../.poolster/client.js'
import type { ReplayFailedWebhookDeliveriesOptions, ReplayFailedWebhookDeliveriesResponses } from '../../models/webhooks/ReplayFailedWebhookDeliveries.js'
import { client, resolveResponse } from '../../.poolster/client.js'

/**
 * {@link /webhooks/:id/replay}
 */
export function replayFailedWebhookDeliveries<ThrowOnError extends boolean = true>(
  options: Options<ReplayFailedWebhookDeliveriesOptions, ThrowOnError>,
): Promise<ResponseResult<RequestResult<ReplayFailedWebhookDeliveriesResponses, ThrowOnError>, ThrowOnError>> {
  const { client: request = client, ...config } = options
  const throwOnError = (config.throwOnError ?? true) as ThrowOnError

  return resolveResponse(
    request({
      method: 'POST',
      url: '/webhooks/{id}/replay',
      security: [[{ id: 'bearerAuth', type: 'http', scheme: 'bearer' }], [{ id: 'xApiKey', type: 'apiKey', name: 'x-api-key', in: 'header' }]],
      jsonPlan: { lossless: false, refs: poolsterJsonRefs, requests: {"application/json":{"nullable":false,"ref":"WebhookReplay"}}, responses: {"200":{"application/json":{"nullable":false,"ref":"WebhookReplayResponse"}},"401":{"application/json":{"nullable":false,"ref":"WebhookApiError"}},"403":{"application/json":{"nullable":false,"ref":"WebhookApiError"}},"404":{"application/json":{"nullable":false,"ref":"WebhookApiError"}},"409":{"application/json":{"nullable":false,"ref":"WebhookApiError"}},"413":{"application/json":{"nullable":false,"ref":"WebhookApiError"}},"422":{"application/json":{"nullable":false,"ref":"WebhookApiError"}},"503":{"application/json":{"nullable":false,"ref":"WebhookApiError"}}} },
      ...config,
      throwOnError,
    }) as Promise<RequestResult<ReplayFailedWebhookDeliveriesResponses, ThrowOnError>>,
    throwOnError,
  )
}
