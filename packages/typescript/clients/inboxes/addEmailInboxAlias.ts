import { poolsterJsonRefs } from '../_poolster_json_refs.js'
/* eslint-disable no-alert, no-console */

import type { Options, RequestResult, ResponseResult } from '../../.poolster/client.js'
import type { AddEmailInboxAliasOptions, AddEmailInboxAliasResponses } from '../../models/inboxes/AddEmailInboxAlias.js'
import { client, resolveResponse } from '../../.poolster/client.js'

/**
 * {@link /email/inboxes/:inbox_id/aliases}
 */
export function addEmailInboxAlias<ThrowOnError extends boolean = true>(
  options: Options<AddEmailInboxAliasOptions, ThrowOnError>,
): Promise<ResponseResult<RequestResult<AddEmailInboxAliasResponses, ThrowOnError>, ThrowOnError>> {
  const { client: request = client, ...config } = options
  const throwOnError = (config.throwOnError ?? true) as ThrowOnError

  return resolveResponse(
    request({
      method: 'POST',
      url: '/email/inboxes/{inbox_id}/aliases',
      security: [[{ id: 'bearerAuth', type: 'http', scheme: 'bearer' }], [{ id: 'xApiKey', type: 'apiKey', name: 'x-api-key', in: 'header' }]],
      jsonPlan: { lossless: false, refs: poolsterJsonRefs, requests: {"application/json":{"nullable":false,"ref":"AddInboxAlias"}}, responses: {"201":{"application/json":{"nullable":false,"ref":"InboxAliasResponse"}},"401":{"application/json":{"nullable":false,"ref":"ErrorResponse"}},"404":{"application/json":{"nullable":false,"ref":"ErrorResponse"}},"409":{"application/json":{"nullable":false,"ref":"ErrorResponse"}},"422":{"application/json":{"nullable":false,"ref":"ErrorResponse"}},"503":{"application/json":{"nullable":false,"ref":"ErrorResponse"}}} },
      ...config,
      throwOnError,
    }) as Promise<RequestResult<AddEmailInboxAliasResponses, ThrowOnError>>,
    throwOnError,
  )
}
