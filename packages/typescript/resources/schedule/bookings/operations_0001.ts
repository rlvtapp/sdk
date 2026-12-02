import type { ClientInstance } from '../../../.poolster/client.js'
import { listScheduleBookings } from '../../../clients/schedule/listScheduleBookings.js'
import { getScheduleBooking } from '../../../clients/schedule/getScheduleBooking.js'
import { markScheduleBookingAttendance } from '../../../clients/schedule/markScheduleBookingAttendance.js'
import { cancelScheduleBooking } from '../../../clients/schedule/cancelScheduleBooking.js'
import { createScheduleBookingManagementLink } from '../../../clients/schedule/createScheduleBookingManagementLink.js'

export class ScheduleBookingsClientOperations0001 {
  readonly list: typeof listScheduleBookings
  readonly get: typeof getScheduleBooking
  readonly markAttendance: typeof markScheduleBookingAttendance
  readonly cancel: typeof cancelScheduleBooking
  readonly createManagementLink: typeof createScheduleBookingManagementLink

  constructor(client: ClientInstance) {
    this.list = ((options: Parameters<typeof listScheduleBookings>[0]) => listScheduleBookings({ ...options, client })) as typeof listScheduleBookings
    this.get = ((options: Parameters<typeof getScheduleBooking>[0]) => getScheduleBooking({ ...options, client })) as typeof getScheduleBooking
    this.markAttendance = ((options: Parameters<typeof markScheduleBookingAttendance>[0]) => markScheduleBookingAttendance({ ...options, client })) as typeof markScheduleBookingAttendance
    this.cancel = ((options: Parameters<typeof cancelScheduleBooking>[0]) => cancelScheduleBooking({ ...options, client })) as typeof cancelScheduleBooking
    this.createManagementLink = ((options: Parameters<typeof createScheduleBookingManagementLink>[0]) => createScheduleBookingManagementLink({ ...options, client })) as typeof createScheduleBookingManagementLink
  }
}
