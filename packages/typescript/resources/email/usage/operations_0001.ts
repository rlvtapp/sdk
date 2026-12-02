import type { ClientInstance } from '../../../.poolster/client.js'
import { getEmailUsage } from '../../../clients/email/getEmailUsage.js'

export class EmailUsageClientOperations0001 {
  readonly get: typeof getEmailUsage

  constructor(client: ClientInstance) {
    this.get = ((options: Parameters<typeof getEmailUsage>[0]) => getEmailUsage({ ...options, client })) as typeof getEmailUsage
  }
}
