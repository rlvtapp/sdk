import type { ClientInstance } from '../../../.poolster/client.js'
import { sendEmail } from '../../../clients/email/sendEmail.js'
import { sendEmailBatch } from '../../../clients/email/sendEmailBatch.js'
import { queryEmails } from '../../../clients/email/queryEmails.js'
import { cancelEmail } from '../../../clients/email/cancelEmail.js'
import { getEmail } from '../../../clients/email/getEmail.js'
import { rescheduleEmail } from '../../../clients/email/rescheduleEmail.js'
import { listEmailEvents } from '../../../clients/email/listEmailEvents.js'
import { listEmailRecipientEvents } from '../../../clients/email/listEmailRecipientEvents.js'

export class EmailSendsClientOperations0001 {
  readonly send: typeof sendEmail
  readonly sendBatch: typeof sendEmailBatch
  readonly queryEmails: typeof queryEmails
  readonly cancel: typeof cancelEmail
  readonly get: typeof getEmail
  readonly reschedule: typeof rescheduleEmail
  readonly listEvents: typeof listEmailEvents
  readonly listRecipientEvents: typeof listEmailRecipientEvents

  constructor(client: ClientInstance) {
    this.send = ((options: Parameters<typeof sendEmail>[0]) => sendEmail({ ...options, client })) as typeof sendEmail
    this.sendBatch = ((options: Parameters<typeof sendEmailBatch>[0]) => sendEmailBatch({ ...options, client })) as typeof sendEmailBatch
    this.queryEmails = ((options: Parameters<typeof queryEmails>[0]) => queryEmails({ ...options, client })) as typeof queryEmails
    this.cancel = ((options: Parameters<typeof cancelEmail>[0]) => cancelEmail({ ...options, client })) as typeof cancelEmail
    this.get = ((options: Parameters<typeof getEmail>[0]) => getEmail({ ...options, client })) as typeof getEmail
    this.reschedule = ((options: Parameters<typeof rescheduleEmail>[0]) => rescheduleEmail({ ...options, client })) as typeof rescheduleEmail
    this.listEvents = ((options: Parameters<typeof listEmailEvents>[0]) => listEmailEvents({ ...options, client })) as typeof listEmailEvents
    this.listRecipientEvents = ((options: Parameters<typeof listEmailRecipientEvents>[0]) => listEmailRecipientEvents({ ...options, client })) as typeof listEmailRecipientEvents
  }
}
