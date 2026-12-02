import type { ClientInstance } from '../../../.poolster/client.js'
import { trackEmailEvent } from '../../../clients/email/trackEmailEvent.js'

export class EmailEventsClientOperations0001 {
  readonly track: typeof trackEmailEvent

  constructor(client: ClientInstance) {
    this.track = ((options: Parameters<typeof trackEmailEvent>[0]) => trackEmailEvent({ ...options, client })) as typeof trackEmailEvent
  }
}
