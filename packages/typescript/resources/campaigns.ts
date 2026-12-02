import type { ClientInstance } from '../.poolster/client.js'
import { CampaignsClientOperations0001 } from './campaigns/operations_0001.js'

export interface CampaignsClient extends CampaignsClientOperations0001 {}

export class CampaignsClient {
  constructor(client: ClientInstance) {
    Object.assign(this, new CampaignsClientOperations0001(client))
  }
}
