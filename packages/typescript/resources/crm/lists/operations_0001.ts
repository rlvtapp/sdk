import type { ClientInstance } from '../../../.poolster/client.js'
import { listCrmLists } from '../../../clients/crm/listCrmLists.js'
import { createCrmList } from '../../../clients/crm/createCrmList.js'
import { deleteCrmList } from '../../../clients/crm/deleteCrmList.js'
import { getCrmList } from '../../../clients/crm/getCrmList.js'
import { updateCrmList } from '../../../clients/crm/updateCrmList.js'
import { listCrmListAttributes } from '../../../clients/crm/listCrmListAttributes.js'
import { createCrmListAttribute } from '../../../clients/crm/createCrmListAttribute.js'
import { deleteCrmListAttribute } from '../../../clients/crm/deleteCrmListAttribute.js'
import { updateCrmListAttribute } from '../../../clients/crm/updateCrmListAttribute.js'
import { listCrmListEntries } from '../../../clients/crm/listCrmListEntries.js'
import { createCrmListEntry } from '../../../clients/crm/createCrmListEntry.js'
import { deleteCrmListEntry } from '../../../clients/crm/deleteCrmListEntry.js'
import { getCrmListEntry } from '../../../clients/crm/getCrmListEntry.js'
import { updateCrmListEntry } from '../../../clients/crm/updateCrmListEntry.js'

export class CrmListsClientOperations0001 {
  readonly list: typeof listCrmLists
  readonly create: typeof createCrmList
  readonly delete: typeof deleteCrmList
  readonly get: typeof getCrmList
  readonly update: typeof updateCrmList
  readonly listAttributes: typeof listCrmListAttributes
  readonly createAttribute: typeof createCrmListAttribute
  readonly deleteAttribute: typeof deleteCrmListAttribute
  readonly updateAttribute: typeof updateCrmListAttribute
  readonly listEntries: typeof listCrmListEntries
  readonly createEntry: typeof createCrmListEntry
  readonly deleteEntry: typeof deleteCrmListEntry
  readonly getEntry: typeof getCrmListEntry
  readonly updateEntry: typeof updateCrmListEntry

  constructor(client: ClientInstance) {
    this.list = ((options: Parameters<typeof listCrmLists>[0]) => listCrmLists({ ...options, client })) as typeof listCrmLists
    this.create = ((options: Parameters<typeof createCrmList>[0]) => createCrmList({ ...options, client })) as typeof createCrmList
    this.delete = ((options: Parameters<typeof deleteCrmList>[0]) => deleteCrmList({ ...options, client })) as typeof deleteCrmList
    this.get = ((options: Parameters<typeof getCrmList>[0]) => getCrmList({ ...options, client })) as typeof getCrmList
    this.update = ((options: Parameters<typeof updateCrmList>[0]) => updateCrmList({ ...options, client })) as typeof updateCrmList
    this.listAttributes = ((options: Parameters<typeof listCrmListAttributes>[0]) => listCrmListAttributes({ ...options, client })) as typeof listCrmListAttributes
    this.createAttribute = ((options: Parameters<typeof createCrmListAttribute>[0]) => createCrmListAttribute({ ...options, client })) as typeof createCrmListAttribute
    this.deleteAttribute = ((options: Parameters<typeof deleteCrmListAttribute>[0]) => deleteCrmListAttribute({ ...options, client })) as typeof deleteCrmListAttribute
    this.updateAttribute = ((options: Parameters<typeof updateCrmListAttribute>[0]) => updateCrmListAttribute({ ...options, client })) as typeof updateCrmListAttribute
    this.listEntries = ((options: Parameters<typeof listCrmListEntries>[0]) => listCrmListEntries({ ...options, client })) as typeof listCrmListEntries
    this.createEntry = ((options: Parameters<typeof createCrmListEntry>[0]) => createCrmListEntry({ ...options, client })) as typeof createCrmListEntry
    this.deleteEntry = ((options: Parameters<typeof deleteCrmListEntry>[0]) => deleteCrmListEntry({ ...options, client })) as typeof deleteCrmListEntry
    this.getEntry = ((options: Parameters<typeof getCrmListEntry>[0]) => getCrmListEntry({ ...options, client })) as typeof getCrmListEntry
    this.updateEntry = ((options: Parameters<typeof updateCrmListEntry>[0]) => updateCrmListEntry({ ...options, client })) as typeof updateCrmListEntry
  }
}
