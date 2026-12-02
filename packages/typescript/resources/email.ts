import type { ClientInstance } from '../.poolster/client.js'
import { EmailApiKeysClient } from './email/apiKeys.js'
import { EmailCampaignsClient } from './email/campaigns.js'
import { EmailConfigurationClient } from './email/configuration.js'
import { EmailContactsClient } from './email/contacts.js'
import { EmailEventsClient } from './email/events.js'
import { EmailInboundClient } from './email/inbound.js'
import { EmailInboxesClient } from './email/inboxes.js'
import { EmailSendsClient } from './email/sends.js'
import { EmailSuppressionsClient } from './email/suppressions.js'
import { EmailTemplatesClient } from './email/templates.js'
import { EmailTopicsClient } from './email/topics.js'
import { EmailUsageClient } from './email/usage.js'

export class EmailClient {
  readonly apiKeys: EmailApiKeysClient
  readonly campaigns: EmailCampaignsClient
  readonly configuration: EmailConfigurationClient
  readonly contacts: EmailContactsClient
  readonly events: EmailEventsClient
  readonly inbound: EmailInboundClient
  readonly inboxes: EmailInboxesClient
  readonly sends: EmailSendsClient
  readonly suppressions: EmailSuppressionsClient
  readonly templates: EmailTemplatesClient
  readonly topics: EmailTopicsClient
  readonly usage: EmailUsageClient

  constructor(client: ClientInstance) {
    this.apiKeys = new EmailApiKeysClient(client)
    this.campaigns = new EmailCampaignsClient(client)
    this.configuration = new EmailConfigurationClient(client)
    this.contacts = new EmailContactsClient(client)
    this.events = new EmailEventsClient(client)
    this.inbound = new EmailInboundClient(client)
    this.inboxes = new EmailInboxesClient(client)
    this.sends = new EmailSendsClient(client)
    this.suppressions = new EmailSuppressionsClient(client)
    this.templates = new EmailTemplatesClient(client)
    this.topics = new EmailTopicsClient(client)
    this.usage = new EmailUsageClient(client)
  }
}
