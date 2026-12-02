import type { ClientInstance } from '../../../.poolster/client.js'
import { listEmailContactTopics } from '../../../clients/email/listEmailContactTopics.js'
import { updateEmailContactTopics } from '../../../clients/email/updateEmailContactTopics.js'
import { listEmailTopics } from '../../../clients/email/listEmailTopics.js'
import { createEmailTopic } from '../../../clients/email/createEmailTopic.js'
import { getEmailTopic } from '../../../clients/email/getEmailTopic.js'
import { updateEmailTopic } from '../../../clients/email/updateEmailTopic.js'

export class EmailTopicsClientOperations0001 {
  readonly listForContact: typeof listEmailContactTopics
  readonly updateForContact: typeof updateEmailContactTopics
  readonly list: typeof listEmailTopics
  readonly create: typeof createEmailTopic
  readonly get: typeof getEmailTopic
  readonly update: typeof updateEmailTopic

  constructor(client: ClientInstance) {
    this.listForContact = ((options: Parameters<typeof listEmailContactTopics>[0]) => listEmailContactTopics({ ...options, client })) as typeof listEmailContactTopics
    this.updateForContact = ((options: Parameters<typeof updateEmailContactTopics>[0]) => updateEmailContactTopics({ ...options, client })) as typeof updateEmailContactTopics
    this.list = ((options: Parameters<typeof listEmailTopics>[0]) => listEmailTopics({ ...options, client })) as typeof listEmailTopics
    this.create = ((options: Parameters<typeof createEmailTopic>[0]) => createEmailTopic({ ...options, client })) as typeof createEmailTopic
    this.get = ((options: Parameters<typeof getEmailTopic>[0]) => getEmailTopic({ ...options, client })) as typeof getEmailTopic
    this.update = ((options: Parameters<typeof updateEmailTopic>[0]) => updateEmailTopic({ ...options, client })) as typeof updateEmailTopic
  }
}
