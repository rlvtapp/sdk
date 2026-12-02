import type { ClientInstance } from '../../../.poolster/client.js'
import { listEmailInbound } from '../../../clients/email/listEmailInbound.js'
import { getEmailInbound } from '../../../clients/email/getEmailInbound.js'

export class EmailInboundClientOperations0001 {
  readonly list: typeof listEmailInbound
  readonly get: typeof getEmailInbound

  constructor(client: ClientInstance) {
    this.list = ((options: Parameters<typeof listEmailInbound>[0]) => listEmailInbound({ ...options, client })) as typeof listEmailInbound
    this.get = ((options: Parameters<typeof getEmailInbound>[0]) => getEmailInbound({ ...options, client })) as typeof getEmailInbound
  }
}
