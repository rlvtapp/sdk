import { poolsterJsonRefs } from '../_poolster_json_refs.js'
/* eslint-disable no-alert, no-console */

import type { Options, RequestResult, ResponseResult } from '../../.poolster/client.js'
import type { SendWebhookTestOptions, SendWebhookTestResponses } from '../../models/webhooks/SendWebhookTest.js'
import { client, resolveResponse } from '../../.poolster/client.js'

/**
 * {@link /webhooks/:id/test}
 */
export function sendWebhookTest<ThrowOnError extends boolean = true>(
  options: Options<SendWebhookTestOptions, ThrowOnError>,
): Promise<ResponseResult<RequestResult<SendWebhookTestResponses, ThrowOnError>, ThrowOnError>> {
  const { client: request = client, ...config } = options
  const throwOnError = (config.throwOnError ?? true) as ThrowOnError

  return resolveResponse(
    request({
      method: 'POST',
      url: '/webhooks/{id}/test',
      security: [[{ id: 'bearerAuth', type: 'http', scheme: 'bearer' }], [{ id: 'xApiKey', type: 'apiKey', name: 'x-api-key', in: 'header' }]],
      jsonPlan: { lossless: false, refs: poolsterJsonRefs, requests: {"application/json":{"nullable":false,"ref":"WebhookTest"}}, responses: {"200":{"application/json":{"nullable":false,"ref":"WebhookTestResponse"}},"401":{"application/json":{"nullable":false,"ref":"WebhookApiError"}},"403":{"application/json":{"nullable":false,"ref":"WebhookApiError"}},"404":{"application/json":{"nullable":false,"ref":"WebhookApiError"}},"409":{"application/json":{"nullable":false,"ref":"WebhookApiError"}},"413":{"application/json":{"nullable":false,"ref":"WebhookApiError"}},"422":{"application/json":{"nullable":false,"ref":"WebhookApiError"}},"503":{"application/json":{"nullable":false,"ref":"WebhookApiError"}}} },
      ...config,
      throwOnError,
    }) as Promise<RequestResult<SendWebhookTestResponses, ThrowOnError>>,
    throwOnError,
  )
}
