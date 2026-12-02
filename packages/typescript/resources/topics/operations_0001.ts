import type { ClientInstance } from '../../.poolster/client.js'
import { listEmailContactTopics } from '../../clients/topics/listEmailContactTopics.js'
import { updateEmailContactTopics } from '../../clients/topics/updateEmailContactTopics.js'
import { listEmailTopics } from '../../clients/topics/listEmailTopics.js'
import { createEmailTopic } from '../../clients/topics/createEmailTopic.js'
import { getEmailTopic } from '../../clients/topics/getEmailTopic.js'
import { updateEmailTopic } from '../../clients/topics/updateEmailTopic.js'

export class TopicsClientOperations0001 {
  readonly listEmailContact: typeof listEmailContactTopics
  readonly updateEmailContact: typeof updateEmailContactTopics
  readonly listEmail: typeof listEmailTopics
  readonly createEmail: typeof createEmailTopic
  readonly getEmail: typeof getEmailTopic
  readonly updateEmail: typeof updateEmailTopic

  constructor(client: ClientInstance) {
    this.listEmailContact = ((options: Parameters<typeof listEmailContactTopics>[0]) => listEmailContactTopics({ ...options, client })) as typeof listEmailContactTopics
    this.updateEmailContact = ((options: Parameters<typeof updateEmailContactTopics>[0]) => updateEmailContactTopics({ ...options, client })) as typeof updateEmailContactTopics
    this.listEmail = ((options: Parameters<typeof listEmailTopics>[0]) => listEmailTopics({ ...options, client })) as typeof listEmailTopics
    this.createEmail = ((options: Parameters<typeof createEmailTopic>[0]) => createEmailTopic({ ...options, client })) as typeof createEmailTopic
    this.getEmail = ((options: Parameters<typeof getEmailTopic>[0]) => getEmailTopic({ ...options, client })) as typeof getEmailTopic
    this.updateEmail = ((options: Parameters<typeof updateEmailTopic>[0]) => updateEmailTopic({ ...options, client })) as typeof updateEmailTopic
  }
}
