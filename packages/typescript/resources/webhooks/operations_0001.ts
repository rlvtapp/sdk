import type { ClientInstance } from '../../.poolster/client.js'
import { listWebhooks } from '../../clients/webhooks/listWebhooks.js'
import { createWebhook } from '../../clients/webhooks/createWebhook.js'
import { deleteWebhook } from '../../clients/webhooks/deleteWebhook.js'
import { getWebhook } from '../../clients/webhooks/getWebhook.js'
import { updateWebhook } from '../../clients/webhooks/updateWebhook.js'
import { listWebhookDeliveries } from '../../clients/webhooks/listWebhookDeliveries.js'
import { replayWebhookDelivery } from '../../clients/webhooks/replayWebhookDelivery.js'
import { replayFailedWebhookDeliveries } from '../../clients/webhooks/replayFailedWebhookDeliveries.js'
import { rotateWebhookSecret } from '../../clients/webhooks/rotateWebhookSecret.js'
import { sendWebhookTest } from '../../clients/webhooks/sendWebhookTest.js'

export class WebhooksClientOperations0001 {
  readonly list: typeof listWebhooks
  readonly create: typeof createWebhook
  readonly delete: typeof deleteWebhook
  readonly get: typeof getWebhook
  readonly update: typeof updateWebhook
  readonly listWebhookDeliveries: typeof listWebhookDeliveries
  readonly replayWebhookDelivery: typeof replayWebhookDelivery
  readonly replayFailedWebhookDeliveries: typeof replayFailedWebhookDeliveries
  readonly rotateWebhookSecret: typeof rotateWebhookSecret
  readonly sendWebhookTest: typeof sendWebhookTest

  constructor(client: ClientInstance) {
    this.list = ((options: Parameters<typeof listWebhooks>[0]) => listWebhooks({ ...options, client })) as typeof listWebhooks
    this.create = ((options: Parameters<typeof createWebhook>[0]) => createWebhook({ ...options, client })) as typeof createWebhook
    this.delete = ((options: Parameters<typeof deleteWebhook>[0]) => deleteWebhook({ ...options, client })) as typeof deleteWebhook
    this.get = ((options: Parameters<typeof getWebhook>[0]) => getWebhook({ ...options, client })) as typeof getWebhook
    this.update = ((options: Parameters<typeof updateWebhook>[0]) => updateWebhook({ ...options, client })) as typeof updateWebhook
    this.listWebhookDeliveries = ((options: Parameters<typeof listWebhookDeliveries>[0]) => listWebhookDeliveries({ ...options, client })) as typeof listWebhookDeliveries
    this.replayWebhookDelivery = ((options: Parameters<typeof replayWebhookDelivery>[0]) => replayWebhookDelivery({ ...options, client })) as typeof replayWebhookDelivery
    this.replayFailedWebhookDeliveries = ((options: Parameters<typeof replayFailedWebhookDeliveries>[0]) => replayFailedWebhookDeliveries({ ...options, client })) as typeof replayFailedWebhookDeliveries
    this.rotateWebhookSecret = ((options: Parameters<typeof rotateWebhookSecret>[0]) => rotateWebhookSecret({ ...options, client })) as typeof rotateWebhookSecret
    this.sendWebhookTest = ((options: Parameters<typeof sendWebhookTest>[0]) => sendWebhookTest({ ...options, client })) as typeof sendWebhookTest
  }
}
