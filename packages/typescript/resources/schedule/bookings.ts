import type { ClientInstance } from '../../.poolster/client.js'
import { ScheduleBookingsClientOperations0001 } from './bookings/operations_0001.js'

export interface ScheduleBookingsClient extends ScheduleBookingsClientOperations0001 {}

export class ScheduleBookingsClient {
  constructor(client: ClientInstance) {
    Object.assign(this, new ScheduleBookingsClientOperations0001(client))
  }
}
