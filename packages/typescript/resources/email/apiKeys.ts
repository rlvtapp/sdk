import type { ClientInstance } from '../../.poolster/client.js'
import { EmailApiKeysClientOperations0001 } from './apiKeys/operations_0001.js'

export interface EmailApiKeysClient extends EmailApiKeysClientOperations0001 {}

export class EmailApiKeysClient {
  constructor(client: ClientInstance) {
    Object.assign(this, new EmailApiKeysClientOperations0001(client))
  }
}
