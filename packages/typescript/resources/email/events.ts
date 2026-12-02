import type { ClientInstance } from '../../.poolster/client.js'
import { EmailEventsClientOperations0001 } from './events/operations_0001.js'

export interface EmailEventsClient extends EmailEventsClientOperations0001 {}

export class EmailEventsClient {
  constructor(client: ClientInstance) {
    Object.assign(this, new EmailEventsClientOperations0001(client))
  }
}
