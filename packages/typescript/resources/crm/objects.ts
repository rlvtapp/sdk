import type { ClientInstance } from '../../.poolster/client.js'
import { CrmObjectsClientOperations0001 } from './objects/operations_0001.js'

export interface CrmObjectsClient extends CrmObjectsClientOperations0001 {}

export class CrmObjectsClient {
  constructor(client: ClientInstance) {
    Object.assign(this, new CrmObjectsClientOperations0001(client))
  }
}
