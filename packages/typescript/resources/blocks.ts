import type { ClientInstance } from '../.poolster/client.js'
import { BlocksClientOperations0001 } from './blocks/operations_0001.js'

export interface BlocksClient extends BlocksClientOperations0001 {}

export class BlocksClient {
  constructor(client: ClientInstance) {
    Object.assign(this, new BlocksClientOperations0001(client))
  }
}
