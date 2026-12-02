import type { ClientInstance } from '../../.poolster/client.js'
import { PagesCommentsClientOperations0001 } from './comments/operations_0001.js'

export interface PagesCommentsClient extends PagesCommentsClientOperations0001 {}

export class PagesCommentsClient {
  constructor(client: ClientInstance) {
    Object.assign(this, new PagesCommentsClientOperations0001(client))
  }
}
