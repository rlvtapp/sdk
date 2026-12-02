import type { ClientInstance } from '../../.poolster/client.js'
import { listEmailCampaigns } from '../../clients/campaigns/listEmailCampaigns.js'
import { createEmailCampaign } from '../../clients/campaigns/createEmailCampaign.js'
import { listEmailCampaignOptions } from '../../clients/campaigns/listEmailCampaignOptions.js'
import { getEmailCampaign } from '../../clients/campaigns/getEmailCampaign.js'
import { updateEmailCampaign } from '../../clients/campaigns/updateEmailCampaign.js'
import { getEmailCampaignAudience } from '../../clients/campaigns/getEmailCampaignAudience.js'
import { cancelEmailCampaign } from '../../clients/campaigns/cancelEmailCampaign.js'
import { duplicateEmailCampaign } from '../../clients/campaigns/duplicateEmailCampaign.js'
import { resendEmailCampaign } from '../../clients/campaigns/resendEmailCampaign.js'
import { requestEmailCampaignReview } from '../../clients/campaigns/requestEmailCampaignReview.js'
import { scheduleEmailCampaign } from '../../clients/campaigns/scheduleEmailCampaign.js'
import { unscheduleEmailCampaign } from '../../clients/campaigns/unscheduleEmailCampaign.js'

export class CampaignsClientOperations0001 {
  readonly listEmail: typeof listEmailCampaigns
  readonly createEmail: typeof createEmailCampaign
  readonly listEmailCampaignOptions: typeof listEmailCampaignOptions
  readonly getEmail: typeof getEmailCampaign
  readonly updateEmail: typeof updateEmailCampaign
  readonly getEmailCampaignAudience: typeof getEmailCampaignAudience
  readonly cancelEmail: typeof cancelEmailCampaign
  readonly duplicateEmail: typeof duplicateEmailCampaign
  readonly resendEmail: typeof resendEmailCampaign
  readonly requestEmailCampaignReview: typeof requestEmailCampaignReview
  readonly scheduleEmail: typeof scheduleEmailCampaign
  readonly unscheduleEmail: typeof unscheduleEmailCampaign

  constructor(client: ClientInstance) {
    this.listEmail = ((options: Parameters<typeof listEmailCampaigns>[0]) => listEmailCampaigns({ ...options, client })) as typeof listEmailCampaigns
    this.createEmail = ((options: Parameters<typeof createEmailCampaign>[0]) => createEmailCampaign({ ...options, client })) as typeof createEmailCampaign
    this.listEmailCampaignOptions = ((options: Parameters<typeof listEmailCampaignOptions>[0]) => listEmailCampaignOptions({ ...options, client })) as typeof listEmailCampaignOptions
    this.getEmail = ((options: Parameters<typeof getEmailCampaign>[0]) => getEmailCampaign({ ...options, client })) as typeof getEmailCampaign
    this.updateEmail = ((options: Parameters<typeof updateEmailCampaign>[0]) => updateEmailCampaign({ ...options, client })) as typeof updateEmailCampaign
    this.getEmailCampaignAudience = ((options: Parameters<typeof getEmailCampaignAudience>[0]) => getEmailCampaignAudience({ ...options, client })) as typeof getEmailCampaignAudience
    this.cancelEmail = ((options: Parameters<typeof cancelEmailCampaign>[0]) => cancelEmailCampaign({ ...options, client })) as typeof cancelEmailCampaign
    this.duplicateEmail = ((options: Parameters<typeof duplicateEmailCampaign>[0]) => duplicateEmailCampaign({ ...options, client })) as typeof duplicateEmailCampaign
    this.resendEmail = ((options: Parameters<typeof resendEmailCampaign>[0]) => resendEmailCampaign({ ...options, client })) as typeof resendEmailCampaign
    this.requestEmailCampaignReview = ((options: Parameters<typeof requestEmailCampaignReview>[0]) => requestEmailCampaignReview({ ...options, client })) as typeof requestEmailCampaignReview
    this.scheduleEmail = ((options: Parameters<typeof scheduleEmailCampaign>[0]) => scheduleEmailCampaign({ ...options, client })) as typeof scheduleEmailCampaign
    this.unscheduleEmail = ((options: Parameters<typeof unscheduleEmailCampaign>[0]) => unscheduleEmailCampaign({ ...options, client })) as typeof unscheduleEmailCampaign
  }
}
