import type { ClientInstance } from '../.poolster/client.js'
import { ScheduleBookingsClient } from './schedule/bookings.js'
import { ScheduleEventTypesClient } from './schedule/eventTypes.js'
import { ScheduleHostsClient } from './schedule/hosts.js'
import { ScheduleNotificationHistoryClient } from './schedule/notificationHistory.js'
import { ScheduleNotificationSendersClient } from './schedule/notificationSenders.js'
import { ScheduleNotificationSettingsClient } from './schedule/notificationSettings.js'
import { ScheduleSchedulesClient } from './schedule/schedules.js'
import { ScheduleSlotsClient } from './schedule/slots.js'

export class ScheduleClient {
  readonly bookings: ScheduleBookingsClient
  readonly eventTypes: ScheduleEventTypesClient
  readonly hosts: ScheduleHostsClient
  readonly notificationHistory: ScheduleNotificationHistoryClient
  readonly notificationSenders: ScheduleNotificationSendersClient
  readonly notificationSettings: ScheduleNotificationSettingsClient
  readonly schedules: ScheduleSchedulesClient
  readonly slots: ScheduleSlotsClient

  constructor(client: ClientInstance) {
    this.bookings = new ScheduleBookingsClient(client)
    this.eventTypes = new ScheduleEventTypesClient(client)
    this.hosts = new ScheduleHostsClient(client)
    this.notificationHistory = new ScheduleNotificationHistoryClient(client)
    this.notificationSenders = new ScheduleNotificationSendersClient(client)
    this.notificationSettings = new ScheduleNotificationSettingsClient(client)
    this.schedules = new ScheduleSchedulesClient(client)
    this.slots = new ScheduleSlotsClient(client)
  }
}
