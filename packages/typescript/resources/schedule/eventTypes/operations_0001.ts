import type { ClientInstance } from '../../../.poolster/client.js'
import { listScheduleEventTypes } from '../../../clients/schedule/listScheduleEventTypes.js'
import { createScheduleEventType } from '../../../clients/schedule/createScheduleEventType.js'
import { getScheduleEventType } from '../../../clients/schedule/getScheduleEventType.js'
import { replaceScheduleEventType } from '../../../clients/schedule/replaceScheduleEventType.js'
import { listSchedulePrivateLinks } from '../../../clients/schedule/listSchedulePrivateLinks.js'
import { issueSchedulePrivateLink } from '../../../clients/schedule/issueSchedulePrivateLink.js'
import { revokeSchedulePrivateLink } from '../../../clients/schedule/revokeSchedulePrivateLink.js'

export class ScheduleEventTypesClientOperations0001 {
  readonly list: typeof listScheduleEventTypes
  readonly create: typeof createScheduleEventType
  readonly get: typeof getScheduleEventType
  readonly replace: typeof replaceScheduleEventType
  readonly listPrivateLinks: typeof listSchedulePrivateLinks
  readonly issuePrivateLink: typeof issueSchedulePrivateLink
  readonly revokePrivateLink: typeof revokeSchedulePrivateLink

  constructor(client: ClientInstance) {
    this.list = ((options: Parameters<typeof listScheduleEventTypes>[0]) => listScheduleEventTypes({ ...options, client })) as typeof listScheduleEventTypes
    this.create = ((options: Parameters<typeof createScheduleEventType>[0]) => createScheduleEventType({ ...options, client })) as typeof createScheduleEventType
    this.get = ((options: Parameters<typeof getScheduleEventType>[0]) => getScheduleEventType({ ...options, client })) as typeof getScheduleEventType
    this.replace = ((options: Parameters<typeof replaceScheduleEventType>[0]) => replaceScheduleEventType({ ...options, client })) as typeof replaceScheduleEventType
    this.listPrivateLinks = ((options: Parameters<typeof listSchedulePrivateLinks>[0]) => listSchedulePrivateLinks({ ...options, client })) as typeof listSchedulePrivateLinks
    this.issuePrivateLink = ((options: Parameters<typeof issueSchedulePrivateLink>[0]) => issueSchedulePrivateLink({ ...options, client })) as typeof issueSchedulePrivateLink
    this.revokePrivateLink = ((options: Parameters<typeof revokeSchedulePrivateLink>[0]) => revokeSchedulePrivateLink({ ...options, client })) as typeof revokeSchedulePrivateLink
  }
}
