import { accountHackingGuide } from './account-hacking'
import { cyberbullyingGuide } from './cyberbullying'
import { financialFraudGuide } from './financial-fraud'
import { intimateImageAbuseGuide } from './intimate-image-abuse'
import { onlineStalkingGuide } from './online-stalking'
import { sextortionGuide } from './sextortion'
import type { IncidentGuide, IncidentId } from '../../types/incident'

export const INCIDENT_GUIDES: IncidentGuide[] = [
  intimateImageAbuseGuide,
  cyberbullyingGuide,
  sextortionGuide,
  accountHackingGuide,
  onlineStalkingGuide,
  financialFraudGuide,
]

export const INCIDENT_MAP: Record<IncidentId, IncidentGuide> = {
  'intimate-image-abuse': intimateImageAbuseGuide,
  cyberbullying: cyberbullyingGuide,
  sextortion: sextortionGuide,
  'account-hacking': accountHackingGuide,
  'online-stalking': onlineStalkingGuide,
  'financial-fraud': financialFraudGuide,
}

export function getIncidentById(id: string): IncidentGuide | undefined {
  return INCIDENT_MAP[id as IncidentId]
}
