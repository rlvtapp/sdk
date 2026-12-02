import type { ClientInstance } from '../.poolster/client.js'
import { CrmListsClient } from './crm/lists.js'
import { CrmNotesClient } from './crm/notes.js'
import { CrmObjectsClient } from './crm/objects.js'
import { CrmRecordsClient } from './crm/records.js'
import { CrmTasksClient } from './crm/tasks.js'

export class CrmClient {
  readonly lists: CrmListsClient
  readonly notes: CrmNotesClient
  readonly objects: CrmObjectsClient
  readonly records: CrmRecordsClient
  readonly tasks: CrmTasksClient

  constructor(client: ClientInstance) {
    this.lists = new CrmListsClient(client)
    this.notes = new CrmNotesClient(client)
    this.objects = new CrmObjectsClient(client)
    this.records = new CrmRecordsClient(client)
    this.tasks = new CrmTasksClient(client)
  }
}
