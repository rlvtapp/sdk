import type { ClientInstance } from '../../.poolster/client.js'
import { EmailUsageClientOperations0001 } from './usage/operations_0001.js'

export interface EmailUsageClient extends EmailUsageClientOperations0001 {}

export class EmailUsageClient {
  constructor(client: ClientInstance) {
    Object.assign(this, new EmailUsageClientOperations0001(client))
  }
}
