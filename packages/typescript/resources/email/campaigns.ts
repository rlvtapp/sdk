import type { ClientInstance } from '../../.poolster/client.js'
import { EmailCampaignsClientOperations0001 } from './campaigns/operations_0001.js'

export interface EmailCampaignsClient extends EmailCampaignsClientOperations0001 {}

export class EmailCampaignsClient {
  constructor(client: ClientInstance) {
    Object.assign(this, new EmailCampaignsClientOperations0001(client))
  }
}
