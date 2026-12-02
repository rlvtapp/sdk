import type { ClientInstance } from '../../.poolster/client.js'
import { EmailTemplatesClientOperations0001 } from './templates/operations_0001.js'

export interface EmailTemplatesClient extends EmailTemplatesClientOperations0001 {}

export class EmailTemplatesClient {
  constructor(client: ClientInstance) {
    Object.assign(this, new EmailTemplatesClientOperations0001(client))
  }
}
