import type { ClientInstance } from '../../.poolster/client.js'
import { ScheduleSchedulesClientOperations0001 } from './schedules/operations_0001.js'

export interface ScheduleSchedulesClient extends ScheduleSchedulesClientOperations0001 {}

export class ScheduleSchedulesClient {
  constructor(client: ClientInstance) {
    Object.assign(this, new ScheduleSchedulesClientOperations0001(client))
  }
}
