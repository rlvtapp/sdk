import type { ClientInstance } from '../.poolster/client.js'
import { PagesClientOperations0001 } from './pages/operations_0001.js'
import { PagesCommentsClient } from './pages/comments.js'

export interface PagesClient extends PagesClientOperations0001 {}

export class PagesClient {
  readonly comments: PagesCommentsClient

  constructor(client: ClientInstance) {
    Object.assign(this, new PagesClientOperations0001(client))
    this.comments = new PagesCommentsClient(client)
  }
}
