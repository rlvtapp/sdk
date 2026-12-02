import { poolsterJsonRefs } from '../_poolster_json_refs.js'
/* eslint-disable no-alert, no-console */

import type { Options, RequestResult, ResponseResult } from '../../.poolster/client.js'
import type { ListEmailContactTopicsOptions, ListEmailContactTopicsResponses } from '../../models/topics/ListEmailContactTopics.js'
import { client, resolveResponse } from '../../.poolster/client.js'

/**
 * {@link /email/contacts/:id/topics}
 */
export function listEmailContactTopics<ThrowOnError extends boolean = true>(
  options: Options<ListEmailContactTopicsOptions, ThrowOnError>,
): Promise<ResponseResult<RequestResult<ListEmailContactTopicsResponses, ThrowOnError>, ThrowOnError>> {
  const { client: request = client, ...config } = options
  const throwOnError = (config.throwOnError ?? true) as ThrowOnError

  return resolveResponse(
    request({
      method: 'GET',
      url: '/email/contacts/{id}/topics',
      security: [[{ id: 'bearerAuth', type: 'http', scheme: 'bearer' }], [{ id: 'xApiKey', type: 'apiKey', name: 'x-api-key', in: 'header' }]],
      jsonPlan: { lossless: false, refs: poolsterJsonRefs, requests: {}, responses: {"200":{"application/json":{"nullable":false,"ref":"ContactTopicListResponse"}},"401":{"application/json":{"nullable":false,"ref":"ErrorResponse"}},"404":{"application/json":{"nullable":false,"ref":"ErrorResponse"}},"503":{"application/json":{"nullable":false,"ref":"ErrorResponse"}}} },
      ...config,
      throwOnError,
    }) as Promise<RequestResult<ListEmailContactTopicsResponses, ThrowOnError>>,
    throwOnError,
  )
}
