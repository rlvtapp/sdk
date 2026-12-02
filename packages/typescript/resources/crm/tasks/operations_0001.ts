import type { ClientInstance } from '../../../.poolster/client.js'
import { deleteCrmTask } from '../../../clients/crm/deleteCrmTask.js'
import { getCrmTask } from '../../../clients/crm/getCrmTask.js'
import { updateCrmTask } from '../../../clients/crm/updateCrmTask.js'

export class CrmTasksClientOperations0001 {
  readonly delete: typeof deleteCrmTask
  readonly get: typeof getCrmTask
  readonly update: typeof updateCrmTask

  constructor(client: ClientInstance) {
    this.delete = ((options: Parameters<typeof deleteCrmTask>[0]) => deleteCrmTask({ ...options, client })) as typeof deleteCrmTask
    this.get = ((options: Parameters<typeof getCrmTask>[0]) => getCrmTask({ ...options, client })) as typeof getCrmTask
    this.update = ((options: Parameters<typeof updateCrmTask>[0]) => updateCrmTask({ ...options, client })) as typeof updateCrmTask
  }
}
