import type { ClientInstance } from '../.poolster/client.js'
import { TopicsClientOperations0001 } from './topics/operations_0001.js'

export interface TopicsClient extends TopicsClientOperations0001 {}

export class TopicsClient {
  constructor(client: ClientInstance) {
    Object.assign(this, new TopicsClientOperations0001(client))
  }
}
