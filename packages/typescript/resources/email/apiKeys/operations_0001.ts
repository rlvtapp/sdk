import type { ClientInstance } from '../../../.poolster/client.js'
import { listEmailApiKeys } from '../../../clients/email/listEmailApiKeys.js'
import { createEmailApiKey } from '../../../clients/email/createEmailApiKey.js'
import { revokeEmailApiKey } from '../../../clients/email/revokeEmailApiKey.js'

export class EmailApiKeysClientOperations0001 {
  readonly list: typeof listEmailApiKeys
  readonly create: typeof createEmailApiKey
  readonly revoke: typeof revokeEmailApiKey

  constructor(client: ClientInstance) {
    this.list = ((options: Parameters<typeof listEmailApiKeys>[0]) => listEmailApiKeys({ ...options, client })) as typeof listEmailApiKeys
    this.create = ((options: Parameters<typeof createEmailApiKey>[0]) => createEmailApiKey({ ...options, client })) as typeof createEmailApiKey
    this.revoke = ((options: Parameters<typeof revokeEmailApiKey>[0]) => revokeEmailApiKey({ ...options, client })) as typeof revokeEmailApiKey
  }
}
