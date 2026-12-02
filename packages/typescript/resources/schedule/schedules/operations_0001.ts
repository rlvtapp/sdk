import type { ClientInstance } from '../../../.poolster/client.js'
import { listScheduleSchedules } from '../../../clients/schedule/listScheduleSchedules.js'
import { createScheduleAvailability } from '../../../clients/schedule/createScheduleAvailability.js'
import { deleteScheduleAvailability } from '../../../clients/schedule/deleteScheduleAvailability.js'
import { getScheduleAvailability } from '../../../clients/schedule/getScheduleAvailability.js'
import { replaceScheduleAvailability } from '../../../clients/schedule/replaceScheduleAvailability.js'

export class ScheduleSchedulesClientOperations0001 {
  readonly list: typeof listScheduleSchedules
  readonly createAvailability: typeof createScheduleAvailability
  readonly deleteAvailability: typeof deleteScheduleAvailability
  readonly getAvailability: typeof getScheduleAvailability
  readonly replaceAvailability: typeof replaceScheduleAvailability

  constructor(client: ClientInstance) {
    this.list = ((options: Parameters<typeof listScheduleSchedules>[0]) => listScheduleSchedules({ ...options, client })) as typeof listScheduleSchedules
    this.createAvailability = ((options: Parameters<typeof createScheduleAvailability>[0]) => createScheduleAvailability({ ...options, client })) as typeof createScheduleAvailability
    this.deleteAvailability = ((options: Parameters<typeof deleteScheduleAvailability>[0]) => deleteScheduleAvailability({ ...options, client })) as typeof deleteScheduleAvailability
    this.getAvailability = ((options: Parameters<typeof getScheduleAvailability>[0]) => getScheduleAvailability({ ...options, client })) as typeof getScheduleAvailability
    this.replaceAvailability = ((options: Parameters<typeof replaceScheduleAvailability>[0]) => replaceScheduleAvailability({ ...options, client })) as typeof replaceScheduleAvailability
  }
}
