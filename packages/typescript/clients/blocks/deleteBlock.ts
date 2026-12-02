import { poolsterJsonRefs } from '../_poolster_json_refs.js'
/* eslint-disable no-alert, no-console */

import type { Options, RequestResult, ResponseResult } from '../../.poolster/client.js'
import type { DeleteBlockOptions, DeleteBlockResponses } from '../../models/blocks/DeleteBlock.js'
import { client, resolveResponse } from '../../.poolster/client.js'

/**
 * {@link /blocks/:block_id}
 */
export function deleteBlock<ThrowOnError extends boolean = true>(
  options: Options<DeleteBlockOptions, ThrowOnError>,
): Promise<ResponseResult<RequestResult<DeleteBlockResponses, ThrowOnError>, ThrowOnError>> {
  const { client: request = client, ...config } = options
  const throwOnError = (config.throwOnError ?? true) as ThrowOnError

  return resolveResponse(
    request({
      method: 'DELETE',
      url: '/blocks/{block_id}',
      security: [[{ id: 'bearerAuth', type: 'http', scheme: 'bearer' }], [{ id: 'xApiKey', type: 'apiKey', name: 'x-api-key', in: 'header' }]],
      jsonPlan: { lossless: false, refs: poolsterJsonRefs, requests: {}, responses: {"200":{"application/json":{"additional":null,"fields":{"api_version":{"kind":"string","nullable":false},"data":{"nullable":false,"ref":"PagesBlock"}},"kind":"object","nullable":false,"required":["api_version","data"]}},"400":{"application/json":{"nullable":false,"ref":"PagesApiError"}},"401":{"application/json":{"nullable":false,"ref":"PagesApiError"}},"403":{"application/json":{"nullable":false,"ref":"PagesApiError"}},"404":{"application/json":{"nullable":false,"ref":"PagesApiError"}},"409":{"application/json":{"nullable":false,"ref":"PagesApiError"}},"413":{"application/json":{"nullable":false,"ref":"PagesApiError"}},"415":{"application/json":{"nullable":false,"ref":"PagesApiError"}},"429":{"application/json":{"nullable":false,"ref":"PagesApiError"}},"503":{"application/json":{"nullable":false,"ref":"PagesApiError"}}} },
      ...config,
      throwOnError,
    }) as Promise<RequestResult<DeleteBlockResponses, ThrowOnError>>,
    throwOnError,
  )
}
