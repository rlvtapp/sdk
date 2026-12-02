import { poolsterJsonRefs } from '../_poolster_json_refs.js'
/* eslint-disable no-alert, no-console */

import type { Options, RequestResult, ResponseResult } from '../../.poolster/client.js'
import type { CreatePageCommentOptions, CreatePageCommentResponses } from '../../models/comments/CreatePageComment.js'
import { client, resolveResponse } from '../../.poolster/client.js'

/**
 * {@link /pages/comments}
 */
export function createPageComment<ThrowOnError extends boolean = true>(
  options: Options<CreatePageCommentOptions, ThrowOnError>,
): Promise<ResponseResult<RequestResult<CreatePageCommentResponses, ThrowOnError>, ThrowOnError>> {
  const { client: request = client, ...config } = options
  const throwOnError = (config.throwOnError ?? true) as ThrowOnError

  return resolveResponse(
    request({
      method: 'POST',
      url: '/pages/comments',
      security: [[{ id: 'bearerAuth', type: 'http', scheme: 'bearer' }], [{ id: 'xApiKey', type: 'apiKey', name: 'x-api-key', in: 'header' }]],
      jsonPlan: { lossless: false, refs: poolsterJsonRefs, requests: {"application/json":{"nullable":false,"ref":"PagesCommentCreate"}}, responses: {"200":{"application/json":{"additional":null,"fields":{"api_version":{"kind":"string","nullable":false},"data":{"nullable":false,"ref":"PagesComment"}},"kind":"object","nullable":false,"required":["api_version","data"]}},"400":{"application/json":{"nullable":false,"ref":"PagesApiError"}},"401":{"application/json":{"nullable":false,"ref":"PagesApiError"}},"403":{"application/json":{"nullable":false,"ref":"PagesApiError"}},"404":{"application/json":{"nullable":false,"ref":"PagesApiError"}},"409":{"application/json":{"nullable":false,"ref":"PagesApiError"}},"413":{"application/json":{"nullable":false,"ref":"PagesApiError"}},"415":{"application/json":{"nullable":false,"ref":"PagesApiError"}},"429":{"application/json":{"nullable":false,"ref":"PagesApiError"}},"503":{"application/json":{"nullable":false,"ref":"PagesApiError"}}} },
      ...config,
      throwOnError,
    }) as Promise<RequestResult<CreatePageCommentResponses, ThrowOnError>>,
    throwOnError,
  )
}
