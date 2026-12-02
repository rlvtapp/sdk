import type { ClientInstance } from '../../../.poolster/client.js'
import { listEmailContacts } from '../../../clients/email/listEmailContacts.js'
import { createEmailContact } from '../../../clients/email/createEmailContact.js'
import { queryEmailContacts } from '../../../clients/email/queryEmailContacts.js'
import { deleteEmailContact } from '../../../clients/email/deleteEmailContact.js'
import { getEmailContact } from '../../../clients/email/getEmailContact.js'
import { updateEmailContact } from '../../../clients/email/updateEmailContact.js'
import { listEmailSegments } from '../../../clients/email/listEmailSegments.js'
import { getEmailSegment } from '../../../clients/email/getEmailSegment.js'

export class EmailContactsClientOperations0001 {
  readonly list: typeof listEmailContacts
  readonly create: typeof createEmailContact
  readonly query: typeof queryEmailContacts
  readonly delete: typeof deleteEmailContact
  readonly get: typeof getEmailContact
  readonly update: typeof updateEmailContact
  readonly listSegments: typeof listEmailSegments
  readonly getSegment: typeof getEmailSegment

  constructor(client: ClientInstance) {
    this.list = ((options: Parameters<typeof listEmailContacts>[0]) => listEmailContacts({ ...options, client })) as typeof listEmailContacts
    this.create = ((options: Parameters<typeof createEmailContact>[0]) => createEmailContact({ ...options, client })) as typeof createEmailContact
    this.query = ((options: Parameters<typeof queryEmailContacts>[0]) => queryEmailContacts({ ...options, client })) as typeof queryEmailContacts
    this.delete = ((options: Parameters<typeof deleteEmailContact>[0]) => deleteEmailContact({ ...options, client })) as typeof deleteEmailContact
    this.get = ((options: Parameters<typeof getEmailContact>[0]) => getEmailContact({ ...options, client })) as typeof getEmailContact
    this.update = ((options: Parameters<typeof updateEmailContact>[0]) => updateEmailContact({ ...options, client })) as typeof updateEmailContact
    this.listSegments = ((options: Parameters<typeof listEmailSegments>[0]) => listEmailSegments({ ...options, client })) as typeof listEmailSegments
    this.getSegment = ((options: Parameters<typeof getEmailSegment>[0]) => getEmailSegment({ ...options, client })) as typeof getEmailSegment
  }
}
