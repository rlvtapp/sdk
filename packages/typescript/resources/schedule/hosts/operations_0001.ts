import type { ClientInstance } from '../../../.poolster/client.js'
import { getScheduleHost } from '../../../clients/schedule/getScheduleHost.js'
import { getScheduleHostBookingLimits } from '../../../clients/schedule/getScheduleHostBookingLimits.js'
import { updateScheduleHostBookingLimits } from '../../../clients/schedule/updateScheduleHostBookingLimits.js'
import { getScheduleHostInsights } from '../../../clients/schedule/getScheduleHostInsights.js'
import { exportScheduleHostInsightsCsv } from '../../../clients/schedule/exportScheduleHostInsightsCsv.js'

export class ScheduleHostsClientOperations0001 {
  readonly get: typeof getScheduleHost
  readonly getBookingLimits: typeof getScheduleHostBookingLimits
  readonly updateBookingLimits: typeof updateScheduleHostBookingLimits
  readonly getInsights: typeof getScheduleHostInsights
  readonly exportInsightsCsv: typeof exportScheduleHostInsightsCsv

  constructor(client: ClientInstance) {
    this.get = ((options: Parameters<typeof getScheduleHost>[0]) => getScheduleHost({ ...options, client })) as typeof getScheduleHost
    this.getBookingLimits = ((options: Parameters<typeof getScheduleHostBookingLimits>[0]) => getScheduleHostBookingLimits({ ...options, client })) as typeof getScheduleHostBookingLimits
    this.updateBookingLimits = ((options: Parameters<typeof updateScheduleHostBookingLimits>[0]) => updateScheduleHostBookingLimits({ ...options, client })) as typeof updateScheduleHostBookingLimits
    this.getInsights = ((options: Parameters<typeof getScheduleHostInsights>[0]) => getScheduleHostInsights({ ...options, client })) as typeof getScheduleHostInsights
    this.exportInsightsCsv = ((options: Parameters<typeof exportScheduleHostInsightsCsv>[0]) => exportScheduleHostInsightsCsv({ ...options, client })) as typeof exportScheduleHostInsightsCsv
  }
}
