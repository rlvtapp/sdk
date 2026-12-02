import type { ClientInstance } from '../.poolster/client.js'
import { CommentsClientOperations0001 } from './comments/operations_0001.js'

export interface CommentsClient extends CommentsClientOperations0001 {}

export class CommentsClient {
  constructor(client: ClientInstance) {
    Object.assign(this, new CommentsClientOperations0001(client))
  }
}
