import type { ClientInstance } from '../../.poolster/client.js'
import { ScheduleHostsClientOperations0001 } from './hosts/operations_0001.js'

export interface ScheduleHostsClient extends ScheduleHostsClientOperations0001 {}

export class ScheduleHostsClient {
  constructor(client: ClientInstance) {
    Object.assign(this, new ScheduleHostsClientOperations0001(client))
  }
}
