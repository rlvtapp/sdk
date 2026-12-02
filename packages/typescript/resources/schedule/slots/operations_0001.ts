import type { ClientInstance } from '../../../.poolster/client.js'
import { diagnoseScheduleSlot } from '../../../clients/schedule/diagnoseScheduleSlot.js'

export class ScheduleSlotsClientOperations0001 {
  readonly diagnose: typeof diagnoseScheduleSlot

  constructor(client: ClientInstance) {
    this.diagnose = ((options: Parameters<typeof diagnoseScheduleSlot>[0]) => diagnoseScheduleSlot({ ...options, client })) as typeof diagnoseScheduleSlot
  }
}
