import type { ClientInstance } from '../../.poolster/client.js'
import { listPageComments } from '../../clients/comments/listPageComments.js'
import { createPageComment } from '../../clients/comments/createPageComment.js'

export class CommentsClientOperations0001 {
  readonly listPage: typeof listPageComments
  readonly createPage: typeof createPageComment

  constructor(client: ClientInstance) {
    this.listPage = ((options: Parameters<typeof listPageComments>[0]) => listPageComments({ ...options, client })) as typeof listPageComments
    this.createPage = ((options: Parameters<typeof createPageComment>[0]) => createPageComment({ ...options, client })) as typeof createPageComment
  }
}
