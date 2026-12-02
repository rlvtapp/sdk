import type { ClientInstance } from '../../../.poolster/client.js'
import { listScheduleNotificationHistory } from '../../../clients/schedule/listScheduleNotificationHistory.js'

export class ScheduleNotificationHistoryClientOperations0001 {
  readonly list: typeof listScheduleNotificationHistory

  constructor(client: ClientInstance) {
    this.list = ((options: Parameters<typeof listScheduleNotificationHistory>[0]) => listScheduleNotificationHistory({ ...options, client })) as typeof listScheduleNotificationHistory
  }
}
