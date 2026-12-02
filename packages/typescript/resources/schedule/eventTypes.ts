import type { ClientInstance } from '../../.poolster/client.js'
import { ScheduleEventTypesClientOperations0001 } from './eventTypes/operations_0001.js'

export interface ScheduleEventTypesClient extends ScheduleEventTypesClientOperations0001 {}

export class ScheduleEventTypesClient {
  constructor(client: ClientInstance) {
    Object.assign(this, new ScheduleEventTypesClientOperations0001(client))
  }
}
