import type { ClientInstance } from '../../../.poolster/client.js'
import { getScheduleNotificationSettings } from '../../../clients/schedule/getScheduleNotificationSettings.js'
import { saveScheduleNotificationSettings } from '../../../clients/schedule/saveScheduleNotificationSettings.js'

export class ScheduleNotificationSettingsClientOperations0001 {
  readonly get: typeof getScheduleNotificationSettings
  readonly save: typeof saveScheduleNotificationSettings

  constructor(client: ClientInstance) {
    this.get = ((options: Parameters<typeof getScheduleNotificationSettings>[0]) => getScheduleNotificationSettings({ ...options, client })) as typeof getScheduleNotificationSettings
    this.save = ((options: Parameters<typeof saveScheduleNotificationSettings>[0]) => saveScheduleNotificationSettings({ ...options, client })) as typeof saveScheduleNotificationSettings
  }
}
