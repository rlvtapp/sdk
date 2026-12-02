import type { ClientInstance } from '../../.poolster/client.js'
import { CrmListsClientOperations0001 } from './lists/operations_0001.js'

export interface CrmListsClient extends CrmListsClientOperations0001 {}

export class CrmListsClient {
  constructor(client: ClientInstance) {
    Object.assign(this, new CrmListsClientOperations0001(client))
  }
}
