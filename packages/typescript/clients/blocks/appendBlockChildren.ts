import { poolsterJsonRefs } from '../_poolster_json_refs.js'
/* eslint-disable no-alert, no-console */

import type { Options, RequestResult, ResponseResult } from '../../.poolster/client.js'
import type { AppendBlockChildrenOptions, AppendBlockChildrenResponses } from '../../models/blocks/AppendBlockChildren.js'
import { client, resolveResponse } from '../../.poolster/client.js'

/**
 * {@link /blocks/:block_id/children}
 */
export function appendBlockChildren<ThrowOnError extends boolean = true>(
  options: Options<AppendBlockChildrenOptions, ThrowOnError>,
): Promise<ResponseResult<RequestResult<AppendBlockChildrenResponses, ThrowOnError>, ThrowOnError>> {
  const { client: request = client, ...config } = options
  const throwOnError = (config.throwOnError ?? true) as ThrowOnError

  return resolveResponse(
    request({
      method: 'PATCH',
      url: '/blocks/{block_id}/children',
      security: [[{ id: 'bearerAuth', type: 'http', scheme: 'bearer' }], [{ id: 'xApiKey', type: 'apiKey', name: 'x-api-key', in: 'header' }]],
      jsonPlan: { lossless: false, refs: poolsterJsonRefs, requests: {"application/json":{"nullable":false,"ref":"PagesBlockChildrenAppend"}}, responses: {"200":{"application/json":{"additional":null,"fields":{"api_version":{"kind":"string","nullable":false},"data":{"items":{"nullable":false,"ref":"PagesBlock"},"kind":"array","nullable":false},"page":{"nullable":false,"ref":"PagesPageInfo"}},"kind":"object","nullable":false,"required":["api_version","data","page"]}},"400":{"application/json":{"nullable":false,"ref":"PagesApiError"}},"401":{"application/json":{"nullable":false,"ref":"PagesApiError"}},"403":{"application/json":{"nullable":false,"ref":"PagesApiError"}},"404":{"application/json":{"nullable":false,"ref":"PagesApiError"}},"409":{"application/json":{"nullable":false,"ref":"PagesApiError"}},"413":{"application/json":{"nullable":false,"ref":"PagesApiError"}},"415":{"application/json":{"nullable":false,"ref":"PagesApiError"}},"429":{"application/json":{"nullable":false,"ref":"PagesApiError"}},"503":{"application/json":{"nullable":false,"ref":"PagesApiError"}}} },
      ...config,
      throwOnError,
    }) as Promise<RequestResult<AppendBlockChildrenResponses, ThrowOnError>>,
    throwOnError,
  )
}
