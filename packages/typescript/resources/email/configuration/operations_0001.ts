import type { ClientInstance } from '../../../.poolster/client.js'
import { checkEmailAuth } from '../../../clients/email/checkEmailAuth.js'
import { listEmailDomains } from '../../../clients/email/listEmailDomains.js'
import { createEmailDomain } from '../../../clients/email/createEmailDomain.js'
import { deleteEmailDomain } from '../../../clients/email/deleteEmailDomain.js'
import { getEmailDomain } from '../../../clients/email/getEmailDomain.js'
import { verifyEmailDomain } from '../../../clients/email/verifyEmailDomain.js'
import { listEmailSenderIdentities } from '../../../clients/email/listEmailSenderIdentities.js'
import { getEmailSenderIdentity } from '../../../clients/email/getEmailSenderIdentity.js'

export class EmailConfigurationClientOperations0001 {
  readonly checkAuth: typeof checkEmailAuth
  readonly listDomains: typeof listEmailDomains
  readonly createDomain: typeof createEmailDomain
  readonly deleteDomain: typeof deleteEmailDomain
  readonly getDomain: typeof getEmailDomain
  readonly verifyDomain: typeof verifyEmailDomain
  readonly listSenderIdentities: typeof listEmailSenderIdentities
  readonly getSenderIdentity: typeof getEmailSenderIdentity

  constructor(client: ClientInstance) {
    this.checkAuth = ((options: Parameters<typeof checkEmailAuth>[0]) => checkEmailAuth({ ...options, client })) as typeof checkEmailAuth
    this.listDomains = ((options: Parameters<typeof listEmailDomains>[0]) => listEmailDomains({ ...options, client })) as typeof listEmailDomains
    this.createDomain = ((options: Parameters<typeof createEmailDomain>[0]) => createEmailDomain({ ...options, client })) as typeof createEmailDomain
    this.deleteDomain = ((options: Parameters<typeof deleteEmailDomain>[0]) => deleteEmailDomain({ ...options, client })) as typeof deleteEmailDomain
    this.getDomain = ((options: Parameters<typeof getEmailDomain>[0]) => getEmailDomain({ ...options, client })) as typeof getEmailDomain
    this.verifyDomain = ((options: Parameters<typeof verifyEmailDomain>[0]) => verifyEmailDomain({ ...options, client })) as typeof verifyEmailDomain
    this.listSenderIdentities = ((options: Parameters<typeof listEmailSenderIdentities>[0]) => listEmailSenderIdentities({ ...options, client })) as typeof listEmailSenderIdentities
    this.getSenderIdentity = ((options: Parameters<typeof getEmailSenderIdentity>[0]) => getEmailSenderIdentity({ ...options, client })) as typeof getEmailSenderIdentity
  }
}
