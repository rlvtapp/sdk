import type { ClientInstance } from '../../../.poolster/client.js'
import { listEmailSuppressions } from '../../../clients/email/listEmailSuppressions.js'
import { createEmailSuppression } from '../../../clients/email/createEmailSuppression.js'
import { createEmailSuppressionBatch } from '../../../clients/email/createEmailSuppressionBatch.js'
import { deleteEmailSuppression } from '../../../clients/email/deleteEmailSuppression.js'
import { getEmailSuppression } from '../../../clients/email/getEmailSuppression.js'

export class EmailSuppressionsClientOperations0001 {
  readonly list: typeof listEmailSuppressions
  readonly create: typeof createEmailSuppression
  readonly createBatch: typeof createEmailSuppressionBatch
  readonly delete: typeof deleteEmailSuppression
  readonly get: typeof getEmailSuppression

  constructor(client: ClientInstance) {
    this.list = ((options: Parameters<typeof listEmailSuppressions>[0]) => listEmailSuppressions({ ...options, client })) as typeof listEmailSuppressions
    this.create = ((options: Parameters<typeof createEmailSuppression>[0]) => createEmailSuppression({ ...options, client })) as typeof createEmailSuppression
    this.createBatch = ((options: Parameters<typeof createEmailSuppressionBatch>[0]) => createEmailSuppressionBatch({ ...options, client })) as typeof createEmailSuppressionBatch
    this.delete = ((options: Parameters<typeof deleteEmailSuppression>[0]) => deleteEmailSuppression({ ...options, client })) as typeof deleteEmailSuppression
    this.get = ((options: Parameters<typeof getEmailSuppression>[0]) => getEmailSuppression({ ...options, client })) as typeof getEmailSuppression
  }
}
