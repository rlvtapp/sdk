import type { ClientConfig, ClientInstance } from './.poolster/client.js'
import { createClient } from './.poolster/client.js'
import { BlocksClient } from './resources/blocks.js'
import { CrmClient } from './resources/crm.js'
import { EmailClient } from './resources/email.js'
import { PagesClient } from './resources/pages.js'
import { ScheduleClient } from './resources/schedule.js'
import { WebhooksClient } from './resources/webhooks.js'

export class Relevate {
  /** Configured request transport for direct operations and generated framework hooks. */
  readonly transport: ClientInstance
  readonly blocks: BlocksClient
  readonly crm: CrmClient
  readonly email: EmailClient
  readonly pages: PagesClient
  readonly schedule: ScheduleClient
  readonly webhooks: WebhooksClient

  constructor(config: ClientConfig = {}) {
    this.transport = createClient(config)
    this.blocks = new BlocksClient(this.transport)
    this.crm = new CrmClient(this.transport)
    this.email = new EmailClient(this.transport)
    this.pages = new PagesClient(this.transport)
    this.schedule = new ScheduleClient(this.transport)
    this.webhooks = new WebhooksClient(this.transport)
  }
}
