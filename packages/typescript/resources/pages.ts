import type { ClientInstance } from '../.poolster/client.js'
import { PagesClientOperations0001 } from './pages/operations_0001.js'

export interface PagesClient extends PagesClientOperations0001 {}

export class PagesClient {
  constructor(client: ClientInstance) {
    Object.assign(this, new PagesClientOperations0001(client))
  }
}
