import type { ClientInstance } from '../../.poolster/client.js'
import { ScheduleNotificationHistoryClientOperations0001 } from './notificationHistory/operations_0001.js'

export interface ScheduleNotificationHistoryClient extends ScheduleNotificationHistoryClientOperations0001 {}

export class ScheduleNotificationHistoryClient {
  constructor(client: ClientInstance) {
    Object.assign(this, new ScheduleNotificationHistoryClientOperations0001(client))
  }
}
