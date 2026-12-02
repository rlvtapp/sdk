import type { ClientInstance } from '../../../.poolster/client.js'
import { listScheduleNotificationSenders } from '../../../clients/schedule/listScheduleNotificationSenders.js'

export class ScheduleNotificationSendersClientOperations0001 {
  readonly list: typeof listScheduleNotificationSenders

  constructor(client: ClientInstance) {
    this.list = ((options: Parameters<typeof listScheduleNotificationSenders>[0]) => listScheduleNotificationSenders({ ...options, client })) as typeof listScheduleNotificationSenders
  }
}
