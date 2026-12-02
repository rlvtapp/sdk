import type { ClientInstance } from '../../.poolster/client.js'
import { EmailConfigurationClientOperations0001 } from './configuration/operations_0001.js'

export interface EmailConfigurationClient extends EmailConfigurationClientOperations0001 {}

export class EmailConfigurationClient {
  constructor(client: ClientInstance) {
    Object.assign(this, new EmailConfigurationClientOperations0001(client))
  }
}
