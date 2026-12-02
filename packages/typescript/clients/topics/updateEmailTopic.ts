import { poolsterJsonRefs } from '../_poolster_json_refs.js'
/* eslint-disable no-alert, no-console */

import type { Options, RequestResult, ResponseResult } from '../../.poolster/client.js'
import type { UpdateEmailTopicOptions, UpdateEmailTopicResponses } from '../../models/topics/UpdateEmailTopic.js'
import { client, resolveResponse } from '../../.poolster/client.js'

/**
 * {@link /email/topics/:id}
 */
export function updateEmailTopic<ThrowOnError extends boolean = true>(
  options: Options<UpdateEmailTopicOptions, ThrowOnError>,
): Promise<ResponseResult<RequestResult<UpdateEmailTopicResponses, ThrowOnError>, ThrowOnError>> {
  const { client: request = client, ...config } = options
  const throwOnError = (config.throwOnError ?? true) as ThrowOnError

  return resolveResponse(
    request({
      method: 'PATCH',
      url: '/email/topics/{id}',
      security: [[{ id: 'bearerAuth', type: 'http', scheme: 'bearer' }], [{ id: 'xApiKey', type: 'apiKey', name: 'x-api-key', in: 'header' }]],
      jsonPlan: { lossless: false, refs: poolsterJsonRefs, requests: {"application/json":{"nullable":false,"ref":"UpdateTopic"}}, responses: {"200":{"application/json":{"nullable":false,"ref":"TopicResponse"}},"401":{"application/json":{"nullable":false,"ref":"ErrorResponse"}},"404":{"application/json":{"nullable":false,"ref":"ErrorResponse"}},"409":{"application/json":{"nullable":false,"ref":"ErrorResponse"}},"422":{"application/json":{"nullable":false,"ref":"ErrorResponse"}},"503":{"application/json":{"nullable":false,"ref":"ErrorResponse"}}} },
      ...config,
      throwOnError,
    }) as Promise<RequestResult<UpdateEmailTopicResponses, ThrowOnError>>,
    throwOnError,
  )
}
