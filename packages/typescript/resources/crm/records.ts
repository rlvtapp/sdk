import type { ClientInstance } from '../../.poolster/client.js'
import { CrmRecordsClientOperations0001 } from './records/operations_0001.js'

export interface CrmRecordsClient extends CrmRecordsClientOperations0001 {}

export class CrmRecordsClient {
  constructor(client: ClientInstance) {
    Object.assign(this, new CrmRecordsClientOperations0001(client))
  }
}
