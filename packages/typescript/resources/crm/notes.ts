import type { ClientInstance } from '../../.poolster/client.js'
import { CrmNotesClientOperations0001 } from './notes/operations_0001.js'

export interface CrmNotesClient extends CrmNotesClientOperations0001 {}

export class CrmNotesClient {
  constructor(client: ClientInstance) {
    Object.assign(this, new CrmNotesClientOperations0001(client))
  }
}
