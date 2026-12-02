import type { ClientInstance } from '../../.poolster/client.js'
import { deleteBlock } from '../../clients/blocks/deleteBlock.js'
import { getBlock } from '../../clients/blocks/getBlock.js'
import { updateBlock } from '../../clients/blocks/updateBlock.js'
import { listBlockChildren } from '../../clients/blocks/listBlockChildren.js'
import { appendBlockChildren } from '../../clients/blocks/appendBlockChildren.js'

export class BlocksClientOperations0001 {
  readonly delete: typeof deleteBlock
  readonly get: typeof getBlock
  readonly update: typeof updateBlock
  readonly listChildren: typeof listBlockChildren
  readonly appendChildren: typeof appendBlockChildren

  constructor(client: ClientInstance) {
    this.delete = ((options: Parameters<typeof deleteBlock>[0]) => deleteBlock({ ...options, client })) as typeof deleteBlock
    this.get = ((options: Parameters<typeof getBlock>[0]) => getBlock({ ...options, client })) as typeof getBlock
    this.update = ((options: Parameters<typeof updateBlock>[0]) => updateBlock({ ...options, client })) as typeof updateBlock
    this.listChildren = ((options: Parameters<typeof listBlockChildren>[0]) => listBlockChildren({ ...options, client })) as typeof listBlockChildren
    this.appendChildren = ((options: Parameters<typeof appendBlockChildren>[0]) => appendBlockChildren({ ...options, client })) as typeof appendBlockChildren
  }
}
