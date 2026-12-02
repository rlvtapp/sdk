import type { ClientInstance } from '../../.poolster/client.js'
import { CrmTasksClientOperations0001 } from './tasks/operations_0001.js'

export interface CrmTasksClient extends CrmTasksClientOperations0001 {}

export class CrmTasksClient {
  constructor(client: ClientInstance) {
    Object.assign(this, new CrmTasksClientOperations0001(client))
  }
}
