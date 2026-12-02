import type { ClientInstance } from '../../.poolster/client.js'
import { EmailSendsClientOperations0001 } from './sends/operations_0001.js'

export interface EmailSendsClient extends EmailSendsClientOperations0001 {}

export class EmailSendsClient {
  constructor(client: ClientInstance) {
    Object.assign(this, new EmailSendsClientOperations0001(client))
  }
}
