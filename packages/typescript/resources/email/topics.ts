import type { ClientInstance } from '../../.poolster/client.js'
import { EmailTopicsClientOperations0001 } from './topics/operations_0001.js'

export interface EmailTopicsClient extends EmailTopicsClientOperations0001 {}

export class EmailTopicsClient {
  constructor(client: ClientInstance) {
    Object.assign(this, new EmailTopicsClientOperations0001(client))
  }
}
