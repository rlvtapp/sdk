import type { ClientInstance } from '../../../.poolster/client.js'
import { archiveCrmRecord } from '../../../clients/crm/archiveCrmRecord.js'
import { getCrmRecord } from '../../../clients/crm/getCrmRecord.js'
import { updateCrmRecord } from '../../../clients/crm/updateCrmRecord.js'
import { listCrmActivities } from '../../../clients/crm/listCrmActivities.js'
import { listCrmNotes } from '../../../clients/crm/listCrmNotes.js'
import { createCrmNote } from '../../../clients/crm/createCrmNote.js'
import { listCrmTasks } from '../../../clients/crm/listCrmTasks.js'
import { createCrmTask } from '../../../clients/crm/createCrmTask.js'

export class CrmRecordsClientOperations0001 {
  readonly archive: typeof archiveCrmRecord
  readonly get: typeof getCrmRecord
  readonly update: typeof updateCrmRecord
  readonly listActivities: typeof listCrmActivities
  readonly listNotes: typeof listCrmNotes
  readonly createNote: typeof createCrmNote
  readonly listTasks: typeof listCrmTasks
  readonly createTask: typeof createCrmTask

  constructor(client: ClientInstance) {
    this.archive = ((options: Parameters<typeof archiveCrmRecord>[0]) => archiveCrmRecord({ ...options, client })) as typeof archiveCrmRecord
    this.get = ((options: Parameters<typeof getCrmRecord>[0]) => getCrmRecord({ ...options, client })) as typeof getCrmRecord
    this.update = ((options: Parameters<typeof updateCrmRecord>[0]) => updateCrmRecord({ ...options, client })) as typeof updateCrmRecord
    this.listActivities = ((options: Parameters<typeof listCrmActivities>[0]) => listCrmActivities({ ...options, client })) as typeof listCrmActivities
    this.listNotes = ((options: Parameters<typeof listCrmNotes>[0]) => listCrmNotes({ ...options, client })) as typeof listCrmNotes
    this.createNote = ((options: Parameters<typeof createCrmNote>[0]) => createCrmNote({ ...options, client })) as typeof createCrmNote
    this.listTasks = ((options: Parameters<typeof listCrmTasks>[0]) => listCrmTasks({ ...options, client })) as typeof listCrmTasks
    this.createTask = ((options: Parameters<typeof createCrmTask>[0]) => createCrmTask({ ...options, client })) as typeof createCrmTask
  }
}
