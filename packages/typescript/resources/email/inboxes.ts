import type { ClientInstance } from '../../.poolster/client.js'
import { EmailInboxesClientOperations0001 } from './inboxes/operations_0001.js'

export interface EmailInboxesClient extends EmailInboxesClientOperations0001 {}

export class EmailInboxesClient {
  constructor(client: ClientInstance) {
    Object.assign(this, new EmailInboxesClientOperations0001(client))
  }
}
