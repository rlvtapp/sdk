import type { ClientInstance } from '../../../.poolster/client.js'
import { getEmailAttachment } from '../../../clients/email/getEmailAttachment.js'
import { forwardEmailInbound } from '../../../clients/email/forwardEmailInbound.js'
import { replyToEmailInbound } from '../../../clients/email/replyToEmailInbound.js'
import { listEmailInboxes } from '../../../clients/email/listEmailInboxes.js'
import { createEmailInbox } from '../../../clients/email/createEmailInbox.js'
import { listProvidedEmailDomains } from '../../../clients/email/listProvidedEmailDomains.js'
import { disableEmailInbox } from '../../../clients/email/disableEmailInbox.js'
import { getEmailInbox } from '../../../clients/email/getEmailInbox.js'
import { addEmailInboxAlias } from '../../../clients/email/addEmailInboxAlias.js'
import { removeEmailInboxAlias } from '../../../clients/email/removeEmailInboxAlias.js'
import { sendEmailInboxMessage } from '../../../clients/email/sendEmailInboxMessage.js'
import { listEmailThreads } from '../../../clients/email/listEmailThreads.js'
import { listEmailLabels } from '../../../clients/email/listEmailLabels.js'
import { createEmailLabel } from '../../../clients/email/createEmailLabel.js'
import { deleteEmailLabel } from '../../../clients/email/deleteEmailLabel.js'
import { getEmailThread } from '../../../clients/email/getEmailThread.js'
import { updateEmailThread } from '../../../clients/email/updateEmailThread.js'
import { addEmailThreadNote } from '../../../clients/email/addEmailThreadNote.js'
import { markEmailThreadRead } from '../../../clients/email/markEmailThreadRead.js'

export class EmailInboxesClientOperations0001 {
  readonly getAttachment: typeof getEmailAttachment
  readonly forwardInbound: typeof forwardEmailInbound
  readonly replyToInbound: typeof replyToEmailInbound
  readonly list: typeof listEmailInboxes
  readonly create: typeof createEmailInbox
  readonly listProvidedDomains: typeof listProvidedEmailDomains
  readonly disable: typeof disableEmailInbox
  readonly get: typeof getEmailInbox
  readonly addAlias: typeof addEmailInboxAlias
  readonly removeAlias: typeof removeEmailInboxAlias
  readonly sendMessage: typeof sendEmailInboxMessage
  readonly listThreads: typeof listEmailThreads
  readonly listLabels: typeof listEmailLabels
  readonly createLabel: typeof createEmailLabel
  readonly deleteLabel: typeof deleteEmailLabel
  readonly getThread: typeof getEmailThread
  readonly updateThread: typeof updateEmailThread
  readonly addThreadNote: typeof addEmailThreadNote
  readonly markThreadRead: typeof markEmailThreadRead

  constructor(client: ClientInstance) {
    this.getAttachment = ((options: Parameters<typeof getEmailAttachment>[0]) => getEmailAttachment({ ...options, client })) as typeof getEmailAttachment
    this.forwardInbound = ((options: Parameters<typeof forwardEmailInbound>[0]) => forwardEmailInbound({ ...options, client })) as typeof forwardEmailInbound
    this.replyToInbound = ((options: Parameters<typeof replyToEmailInbound>[0]) => replyToEmailInbound({ ...options, client })) as typeof replyToEmailInbound
    this.list = ((options: Parameters<typeof listEmailInboxes>[0]) => listEmailInboxes({ ...options, client })) as typeof listEmailInboxes
    this.create = ((options: Parameters<typeof createEmailInbox>[0]) => createEmailInbox({ ...options, client })) as typeof createEmailInbox
    this.listProvidedDomains = ((options: Parameters<typeof listProvidedEmailDomains>[0]) => listProvidedEmailDomains({ ...options, client })) as typeof listProvidedEmailDomains
    this.disable = ((options: Parameters<typeof disableEmailInbox>[0]) => disableEmailInbox({ ...options, client })) as typeof disableEmailInbox
    this.get = ((options: Parameters<typeof getEmailInbox>[0]) => getEmailInbox({ ...options, client })) as typeof getEmailInbox
    this.addAlias = ((options: Parameters<typeof addEmailInboxAlias>[0]) => addEmailInboxAlias({ ...options, client })) as typeof addEmailInboxAlias
    this.removeAlias = ((options: Parameters<typeof removeEmailInboxAlias>[0]) => removeEmailInboxAlias({ ...options, client })) as typeof removeEmailInboxAlias
    this.sendMessage = ((options: Parameters<typeof sendEmailInboxMessage>[0]) => sendEmailInboxMessage({ ...options, client })) as typeof sendEmailInboxMessage
    this.listThreads = ((options: Parameters<typeof listEmailThreads>[0]) => listEmailThreads({ ...options, client })) as typeof listEmailThreads
    this.listLabels = ((options: Parameters<typeof listEmailLabels>[0]) => listEmailLabels({ ...options, client })) as typeof listEmailLabels
    this.createLabel = ((options: Parameters<typeof createEmailLabel>[0]) => createEmailLabel({ ...options, client })) as typeof createEmailLabel
    this.deleteLabel = ((options: Parameters<typeof deleteEmailLabel>[0]) => deleteEmailLabel({ ...options, client })) as typeof deleteEmailLabel
    this.getThread = ((options: Parameters<typeof getEmailThread>[0]) => getEmailThread({ ...options, client })) as typeof getEmailThread
    this.updateThread = ((options: Parameters<typeof updateEmailThread>[0]) => updateEmailThread({ ...options, client })) as typeof updateEmailThread
    this.addThreadNote = ((options: Parameters<typeof addEmailThreadNote>[0]) => addEmailThreadNote({ ...options, client })) as typeof addEmailThreadNote
    this.markThreadRead = ((options: Parameters<typeof markEmailThreadRead>[0]) => markEmailThreadRead({ ...options, client })) as typeof markEmailThreadRead
  }
}
