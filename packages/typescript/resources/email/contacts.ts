import type { ClientInstance } from '../../.poolster/client.js'
import { EmailContactsClientOperations0001 } from './contacts/operations_0001.js'

export interface EmailContactsClient extends EmailContactsClientOperations0001 {}

export class EmailContactsClient {
  constructor(client: ClientInstance) {
    Object.assign(this, new EmailContactsClientOperations0001(client))
  }
}
