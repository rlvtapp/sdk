import type { ClientInstance } from '../../.poolster/client.js'
import { createPage } from '../../clients/pages/createPage.js'
import { searchPages } from '../../clients/pages/searchPages.js'
import { getPage } from '../../clients/pages/getPage.js'
import { updatePage } from '../../clients/pages/updatePage.js'
import { getPageMarkdown } from '../../clients/pages/getPageMarkdown.js'
import { movePage } from '../../clients/pages/movePage.js'

export class PagesClientOperations0001 {
  readonly create: typeof createPage
  readonly search: typeof searchPages
  readonly get: typeof getPage
  readonly update: typeof updatePage
  readonly getPageMarkdown: typeof getPageMarkdown
  readonly move: typeof movePage

  constructor(client: ClientInstance) {
    this.create = ((options: Parameters<typeof createPage>[0]) => createPage({ ...options, client })) as typeof createPage
    this.search = ((options: Parameters<typeof searchPages>[0]) => searchPages({ ...options, client })) as typeof searchPages
    this.get = ((options: Parameters<typeof getPage>[0]) => getPage({ ...options, client })) as typeof getPage
    this.update = ((options: Parameters<typeof updatePage>[0]) => updatePage({ ...options, client })) as typeof updatePage
    this.getPageMarkdown = ((options: Parameters<typeof getPageMarkdown>[0]) => getPageMarkdown({ ...options, client })) as typeof getPageMarkdown
    this.move = ((options: Parameters<typeof movePage>[0]) => movePage({ ...options, client })) as typeof movePage
  }
}
