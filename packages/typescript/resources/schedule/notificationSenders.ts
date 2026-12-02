import type { ClientInstance } from '../../.poolster/client.js'
import { ScheduleNotificationSendersClientOperations0001 } from './notificationSenders/operations_0001.js'

export interface ScheduleNotificationSendersClient extends ScheduleNotificationSendersClientOperations0001 {}

export class ScheduleNotificationSendersClient {
  constructor(client: ClientInstance) {
    Object.assign(this, new ScheduleNotificationSendersClientOperations0001(client))
  }
}
