import type { ClientInstance } from '../../.poolster/client.js'
import { ScheduleNotificationSettingsClientOperations0001 } from './notificationSettings/operations_0001.js'

export interface ScheduleNotificationSettingsClient extends ScheduleNotificationSettingsClientOperations0001 {}

export class ScheduleNotificationSettingsClient {
  constructor(client: ClientInstance) {
    Object.assign(this, new ScheduleNotificationSettingsClientOperations0001(client))
  }
}
