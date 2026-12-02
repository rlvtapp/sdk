import type { ClientInstance } from '../../.poolster/client.js'
import { EmailInboundClientOperations0001 } from './inbound/operations_0001.js'

export interface EmailInboundClient extends EmailInboundClientOperations0001 {}

export class EmailInboundClient {
  constructor(client: ClientInstance) {
    Object.assign(this, new EmailInboundClientOperations0001(client))
  }
}
