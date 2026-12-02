import { poolsterJsonRefs } from '../_poolster_json_refs.js'
/* eslint-disable no-alert, no-console */

import type { Options, RequestResult, ResponseResult } from '../../.poolster/client.js'
import type { DuplicateEmailCampaignOptions, DuplicateEmailCampaignResponses } from '../../models/campaigns/DuplicateEmailCampaign.js'
import { client, resolveResponse } from '../../.poolster/client.js'

/**
 * {@link /email/campaigns/:campaign_id/duplicate}
 */
export function duplicateEmailCampaign<ThrowOnError extends boolean = true>(
  options: Options<DuplicateEmailCampaignOptions, ThrowOnError>,
): Promise<ResponseResult<RequestResult<DuplicateEmailCampaignResponses, ThrowOnError>, ThrowOnError>> {
  const { client: request = client, ...config } = options
  const throwOnError = (config.throwOnError ?? true) as ThrowOnError

  return resolveResponse(
    request({
      method: 'POST',
      url: '/email/campaigns/{campaign_id}/duplicate',
      security: [[{ id: 'bearerAuth', type: 'http', scheme: 'bearer' }], [{ id: 'xApiKey', type: 'apiKey', name: 'x-api-key', in: 'header' }]],
      jsonPlan: { lossless: false, refs: poolsterJsonRefs, requests: {"application/json":{"nullable":false,"ref":"EmailCampaignDuplicate"}}, responses: {"201":{"application/json":{"additional":null,"fields":{"api_version":{"kind":"string","nullable":false},"data":{"nullable":false,"ref":"EmailCampaign"}},"kind":"object","nullable":false,"required":["api_version","data"]}},"400":{"application/json":{"nullable":false,"ref":"ErrorResponse"}},"401":{"application/json":{"nullable":false,"ref":"ErrorResponse"}},"403":{"application/json":{"nullable":false,"ref":"ErrorResponse"}},"404":{"application/json":{"nullable":false,"ref":"ErrorResponse"}},"409":{"application/json":{"nullable":false,"ref":"ErrorResponse"}},"422":{"application/json":{"nullable":false,"ref":"ErrorResponse"}},"429":{"application/json":{"nullable":false,"ref":"ErrorResponse"}},"503":{"application/json":{"nullable":false,"ref":"ErrorResponse"}}} },
      ...config,
      throwOnError,
    }) as Promise<RequestResult<DuplicateEmailCampaignResponses, ThrowOnError>>,
    throwOnError,
  )
}
