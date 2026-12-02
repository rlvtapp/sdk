import type { ClientInstance } from '../../.poolster/client.js'
import { EmailSuppressionsClientOperations0001 } from './suppressions/operations_0001.js'

export interface EmailSuppressionsClient extends EmailSuppressionsClientOperations0001 {}

export class EmailSuppressionsClient {
  constructor(client: ClientInstance) {
    Object.assign(this, new EmailSuppressionsClientOperations0001(client))
  }
}
