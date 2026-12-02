import type { ClientInstance } from '../../../.poolster/client.js'
import { deleteCrmNote } from '../../../clients/crm/deleteCrmNote.js'
import { getCrmNote } from '../../../clients/crm/getCrmNote.js'
import { updateCrmNote } from '../../../clients/crm/updateCrmNote.js'

export class CrmNotesClientOperations0001 {
  readonly delete: typeof deleteCrmNote
  readonly get: typeof getCrmNote
  readonly update: typeof updateCrmNote

  constructor(client: ClientInstance) {
    this.delete = ((options: Parameters<typeof deleteCrmNote>[0]) => deleteCrmNote({ ...options, client })) as typeof deleteCrmNote
    this.get = ((options: Parameters<typeof getCrmNote>[0]) => getCrmNote({ ...options, client })) as typeof getCrmNote
    this.update = ((options: Parameters<typeof updateCrmNote>[0]) => updateCrmNote({ ...options, client })) as typeof updateCrmNote
  }
}
