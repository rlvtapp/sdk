import type { ClientInstance } from '../../.poolster/client.js'
import { ScheduleSlotsClientOperations0001 } from './slots/operations_0001.js'

export interface ScheduleSlotsClient extends ScheduleSlotsClientOperations0001 {}

export class ScheduleSlotsClient {
  constructor(client: ClientInstance) {
    Object.assign(this, new ScheduleSlotsClientOperations0001(client))
  }
}
