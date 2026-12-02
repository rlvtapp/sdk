import type { ClientInstance } from '../../../.poolster/client.js'
import { listEmailCampaigns } from '../../../clients/email/listEmailCampaigns.js'
import { createEmailCampaign } from '../../../clients/email/createEmailCampaign.js'
import { listEmailCampaignOptions } from '../../../clients/email/listEmailCampaignOptions.js'
import { getEmailCampaign } from '../../../clients/email/getEmailCampaign.js'
import { updateEmailCampaign } from '../../../clients/email/updateEmailCampaign.js'
import { getEmailCampaignAudience } from '../../../clients/email/getEmailCampaignAudience.js'
import { cancelEmailCampaign } from '../../../clients/email/cancelEmailCampaign.js'
import { duplicateEmailCampaign } from '../../../clients/email/duplicateEmailCampaign.js'
import { resendEmailCampaign } from '../../../clients/email/resendEmailCampaign.js'
import { requestEmailCampaignReview } from '../../../clients/email/requestEmailCampaignReview.js'
import { scheduleEmailCampaign } from '../../../clients/email/scheduleEmailCampaign.js'
import { unscheduleEmailCampaign } from '../../../clients/email/unscheduleEmailCampaign.js'

export class EmailCampaignsClientOperations0001 {
  readonly list: typeof listEmailCampaigns
  readonly create: typeof createEmailCampaign
  readonly listOptions: typeof listEmailCampaignOptions
  readonly get: typeof getEmailCampaign
  readonly update: typeof updateEmailCampaign
  readonly getAudience: typeof getEmailCampaignAudience
  readonly cancel: typeof cancelEmailCampaign
  readonly duplicate: typeof duplicateEmailCampaign
  readonly resend: typeof resendEmailCampaign
  readonly requestReview: typeof requestEmailCampaignReview
  readonly schedule: typeof scheduleEmailCampaign
  readonly unschedule: typeof unscheduleEmailCampaign

  constructor(client: ClientInstance) {
    this.list = ((options: Parameters<typeof listEmailCampaigns>[0]) => listEmailCampaigns({ ...options, client })) as typeof listEmailCampaigns
    this.create = ((options: Parameters<typeof createEmailCampaign>[0]) => createEmailCampaign({ ...options, client })) as typeof createEmailCampaign
    this.listOptions = ((options: Parameters<typeof listEmailCampaignOptions>[0]) => listEmailCampaignOptions({ ...options, client })) as typeof listEmailCampaignOptions
    this.get = ((options: Parameters<typeof getEmailCampaign>[0]) => getEmailCampaign({ ...options, client })) as typeof getEmailCampaign
    this.update = ((options: Parameters<typeof updateEmailCampaign>[0]) => updateEmailCampaign({ ...options, client })) as typeof updateEmailCampaign
    this.getAudience = ((options: Parameters<typeof getEmailCampaignAudience>[0]) => getEmailCampaignAudience({ ...options, client })) as typeof getEmailCampaignAudience
    this.cancel = ((options: Parameters<typeof cancelEmailCampaign>[0]) => cancelEmailCampaign({ ...options, client })) as typeof cancelEmailCampaign
    this.duplicate = ((options: Parameters<typeof duplicateEmailCampaign>[0]) => duplicateEmailCampaign({ ...options, client })) as typeof duplicateEmailCampaign
    this.resend = ((options: Parameters<typeof resendEmailCampaign>[0]) => resendEmailCampaign({ ...options, client })) as typeof resendEmailCampaign
    this.requestReview = ((options: Parameters<typeof requestEmailCampaignReview>[0]) => requestEmailCampaignReview({ ...options, client })) as typeof requestEmailCampaignReview
    this.schedule = ((options: Parameters<typeof scheduleEmailCampaign>[0]) => scheduleEmailCampaign({ ...options, client })) as typeof scheduleEmailCampaign
    this.unschedule = ((options: Parameters<typeof unscheduleEmailCampaign>[0]) => unscheduleEmailCampaign({ ...options, client })) as typeof unscheduleEmailCampaign
  }
}
