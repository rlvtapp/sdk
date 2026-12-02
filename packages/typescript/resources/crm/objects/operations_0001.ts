import type { ClientInstance } from '../../../.poolster/client.js'
import { listCrmObjects } from '../../../clients/crm/listCrmObjects.js'
import { createCrmObject } from '../../../clients/crm/createCrmObject.js'
import { deleteCrmObject } from '../../../clients/crm/deleteCrmObject.js'
import { getCrmObject } from '../../../clients/crm/getCrmObject.js'
import { updateCrmObject } from '../../../clients/crm/updateCrmObject.js'
import { listCrmObjectAttributes } from '../../../clients/crm/listCrmObjectAttributes.js'
import { createCrmObjectAttribute } from '../../../clients/crm/createCrmObjectAttribute.js'
import { deleteCrmObjectAttribute } from '../../../clients/crm/deleteCrmObjectAttribute.js'
import { updateCrmObjectAttribute } from '../../../clients/crm/updateCrmObjectAttribute.js'
import { previewCrmObjectDeletion } from '../../../clients/crm/previewCrmObjectDeletion.js'
import { getCrmObjectQuality } from '../../../clients/crm/getCrmObjectQuality.js'
import { listCrmRecords } from '../../../clients/crm/listCrmRecords.js'
import { createCrmRecord } from '../../../clients/crm/createCrmRecord.js'
import { upsertCrmRecord } from '../../../clients/crm/upsertCrmRecord.js'

export class CrmObjectsClientOperations0001 {
  readonly list: typeof listCrmObjects
  readonly create: typeof createCrmObject
  readonly delete: typeof deleteCrmObject
  readonly get: typeof getCrmObject
  readonly update: typeof updateCrmObject
  readonly listAttributes: typeof listCrmObjectAttributes
  readonly createAttribute: typeof createCrmObjectAttribute
  readonly deleteAttribute: typeof deleteCrmObjectAttribute
  readonly updateAttribute: typeof updateCrmObjectAttribute
  readonly previewDeletion: typeof previewCrmObjectDeletion
  readonly getQuality: typeof getCrmObjectQuality
  readonly listRecords: typeof listCrmRecords
  readonly createRecord: typeof createCrmRecord
  readonly upsertRecord: typeof upsertCrmRecord

  constructor(client: ClientInstance) {
    this.list = ((options: Parameters<typeof listCrmObjects>[0]) => listCrmObjects({ ...options, client })) as typeof listCrmObjects
    this.create = ((options: Parameters<typeof createCrmObject>[0]) => createCrmObject({ ...options, client })) as typeof createCrmObject
    this.delete = ((options: Parameters<typeof deleteCrmObject>[0]) => deleteCrmObject({ ...options, client })) as typeof deleteCrmObject
    this.get = ((options: Parameters<typeof getCrmObject>[0]) => getCrmObject({ ...options, client })) as typeof getCrmObject
    this.update = ((options: Parameters<typeof updateCrmObject>[0]) => updateCrmObject({ ...options, client })) as typeof updateCrmObject
    this.listAttributes = ((options: Parameters<typeof listCrmObjectAttributes>[0]) => listCrmObjectAttributes({ ...options, client })) as typeof listCrmObjectAttributes
    this.createAttribute = ((options: Parameters<typeof createCrmObjectAttribute>[0]) => createCrmObjectAttribute({ ...options, client })) as typeof createCrmObjectAttribute
    this.deleteAttribute = ((options: Parameters<typeof deleteCrmObjectAttribute>[0]) => deleteCrmObjectAttribute({ ...options, client })) as typeof deleteCrmObjectAttribute
    this.updateAttribute = ((options: Parameters<typeof updateCrmObjectAttribute>[0]) => updateCrmObjectAttribute({ ...options, client })) as typeof updateCrmObjectAttribute
    this.previewDeletion = ((options: Parameters<typeof previewCrmObjectDeletion>[0]) => previewCrmObjectDeletion({ ...options, client })) as typeof previewCrmObjectDeletion
    this.getQuality = ((options: Parameters<typeof getCrmObjectQuality>[0]) => getCrmObjectQuality({ ...options, client })) as typeof getCrmObjectQuality
    this.listRecords = ((options: Parameters<typeof listCrmRecords>[0]) => listCrmRecords({ ...options, client })) as typeof listCrmRecords
    this.createRecord = ((options: Parameters<typeof createCrmRecord>[0]) => createCrmRecord({ ...options, client })) as typeof createCrmRecord
    this.upsertRecord = ((options: Parameters<typeof upsertCrmRecord>[0]) => upsertCrmRecord({ ...options, client })) as typeof upsertCrmRecord
  }
}
