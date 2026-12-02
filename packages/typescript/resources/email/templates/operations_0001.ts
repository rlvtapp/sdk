import type { ClientInstance } from '../../../.poolster/client.js'
import { listEmailTemplates } from '../../../clients/email/listEmailTemplates.js'
import { createEmailTemplate } from '../../../clients/email/createEmailTemplate.js'
import { deleteEmailTemplate } from '../../../clients/email/deleteEmailTemplate.js'
import { getEmailTemplate } from '../../../clients/email/getEmailTemplate.js'
import { updateEmailTemplate } from '../../../clients/email/updateEmailTemplate.js'
import { duplicateEmailTemplate } from '../../../clients/email/duplicateEmailTemplate.js'
import { publishEmailTemplate } from '../../../clients/email/publishEmailTemplate.js'
import { renderEmailTemplate } from '../../../clients/email/renderEmailTemplate.js'

export class EmailTemplatesClientOperations0001 {
  readonly list: typeof listEmailTemplates
  readonly create: typeof createEmailTemplate
  readonly delete: typeof deleteEmailTemplate
  readonly get: typeof getEmailTemplate
  readonly update: typeof updateEmailTemplate
  readonly duplicate: typeof duplicateEmailTemplate
  readonly publish: typeof publishEmailTemplate
  readonly render: typeof renderEmailTemplate

  constructor(client: ClientInstance) {
    this.list = ((options: Parameters<typeof listEmailTemplates>[0]) => listEmailTemplates({ ...options, client })) as typeof listEmailTemplates
    this.create = ((options: Parameters<typeof createEmailTemplate>[0]) => createEmailTemplate({ ...options, client })) as typeof createEmailTemplate
    this.delete = ((options: Parameters<typeof deleteEmailTemplate>[0]) => deleteEmailTemplate({ ...options, client })) as typeof deleteEmailTemplate
    this.get = ((options: Parameters<typeof getEmailTemplate>[0]) => getEmailTemplate({ ...options, client })) as typeof getEmailTemplate
    this.update = ((options: Parameters<typeof updateEmailTemplate>[0]) => updateEmailTemplate({ ...options, client })) as typeof updateEmailTemplate
    this.duplicate = ((options: Parameters<typeof duplicateEmailTemplate>[0]) => duplicateEmailTemplate({ ...options, client })) as typeof duplicateEmailTemplate
    this.publish = ((options: Parameters<typeof publishEmailTemplate>[0]) => publishEmailTemplate({ ...options, client })) as typeof publishEmailTemplate
    this.render = ((options: Parameters<typeof renderEmailTemplate>[0]) => renderEmailTemplate({ ...options, client })) as typeof renderEmailTemplate
  }
}
