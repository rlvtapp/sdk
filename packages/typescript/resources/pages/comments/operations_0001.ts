import type { ClientInstance } from '../../../.poolster/client.js'
import { listPageComments } from '../../../clients/pages/listPageComments.js'
import { createPageComment } from '../../../clients/pages/createPageComment.js'

export class PagesCommentsClientOperations0001 {
  readonly list: typeof listPageComments
  readonly create: typeof createPageComment

  constructor(client: ClientInstance) {
    this.list = ((options: Parameters<typeof listPageComments>[0]) => listPageComments({ ...options, client })) as typeof listPageComments
    this.create = ((options: Parameters<typeof createPageComment>[0]) => createPageComment({ ...options, client })) as typeof createPageComment
  }
}
