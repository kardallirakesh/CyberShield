export type IncidentId =
  | 'intimate-image-abuse'
  | 'cyberbullying'
  | 'sextortion'
  | 'account-hacking'
  | 'online-stalking'
  | 'financial-fraud'

export type SeverityLevel = 'critical' | 'high' | 'urgent'

export type SourceJurisdiction = 'india-govt' | 'india-regulator' | 'platform-official' | 'international-safety'

export type VerificationStatus = 'verified' | 'needs-review'

export interface SourceRecord {
  id: string
  title: string
  organization: string
  url: string
  jurisdiction: SourceJurisdiction
  lastVerified: string // YYYY-MM-DD
  status: VerificationStatus
  notes: string
  eligibility?: string
}

export interface HelplineRecord {
  id: string
  name: string
  number: string
  telHref?: string
  availability: string
  availabilityVerified: boolean
  scope: string
  jurisdiction: 'India (National)' | 'India (State-integrated)'
  whenToCall: string
  sourceId: string
  lastVerified: string
}

export type HowToPlatformId =
  | 'instagram'
  | 'facebook'
  | 'whatsapp'
  | 'google'
  | 'apple'
  | 'x'
  | 'linkedin'

export interface PlatformHowTo {
  platform: HowToPlatformId
  label: string
  menuPath: string[]
  steps: string[]
  verifyChange: string
  ifUnavailable: string
  docUrl: string
  docLabel: string
  lastVerified: string
  sourceId: string
}

export interface HowToGuide {
  id: string
  title: string
  summary: string
  generalSteps?: string[]
  verifyChange?: string
  ifUnavailable?: string
  platforms?: PlatformHowTo[]
  officialDocs?: {
    label: string
    url: string
    sourceId: string
    lastVerified: string
  }[]
}

export interface ActionStep {
  id: string
  title: string
  instruction: string
  warning?: string
  isUrgent?: boolean
  kind: 'official-procedure' | 'safety-guidance'
  sourceId?: string
  howToId?: string
  /** Optional condition keys; if present, step is highlighted or tailored when matching triage answers exist */
  appliesWhen?: Record<string, string[]>
}

export interface EvidenceItem {
  id: string
  label: string
  detail: string
  whyItMatters: string
  safetyNote?: string
  appliesWhen?: Record<string, string[]>
}

export interface ReportingChannel {
  id: string
  name: string
  category: 'government' | 'platform' | 'financial' | 'support'
  isPrimary?: boolean
  url?: string
  email?: string
  phone?: string
  description: string
  eligibility?: string
  prepareBeforeReporting: string[]
  submissionSteps: string[]
  jurisdictionLabel: string
  sourceId: string
  appliesWhen?: Record<string, string[]>
}

export interface FallbackRoute {
  id: string
  failureConditionLabel: string
  failureSummary: string
  primaryChannelRef: string
  primaryAction: string
  alternativeRouteTitle: string
  alternativeSteps: string[]
  alternativeUrl?: string
  alternativePhone?: string
  escalationRouteTitle: string
  escalationSteps: string[]
  escalationUrl?: string
  requiredEvidence: string[]
  followUpInstructions: string[]
  caveat: string
  sourceId?: string
}

export interface SecureStep {
  id: string
  domain: 'account' | 'password' | '2fa' | 'privacy' | 'financial' | 'device' | 'physical'
  title: string
  instruction: string
  sourceId?: string
  howToId?: string
  appliesWhen?: Record<string, string[]>
}

export interface RecoveryStep {
  id: string
  phase: 'immediate-followup' | 'complaint-tracking' | 'escalation' | 'long-term-protection'
  title: string
  instruction: string
  referenceTip?: string
  sourceId?: string
  appliesWhen?: Record<string, string[]>
}

export interface TriageOption {
  value: string
  label: string
  description?: string
}

export interface TriageQuestion {
  id: string
  question: string
  helperText?: string
  options: TriageOption[]
}

export interface TriageAdvisory {
  id: string
  appliesWhen: Record<string, string[]>
  tone: 'critical' | 'info' | 'warning'
  title: string
  summary: string
  highlightedActionIds?: string[]
  highlightedChannelIds?: string[]
}

export interface IncidentGuide {
  id: IncidentId
  slug: IncidentId
  shortTitle: string
  title: string
  cardDescription: string
  severity: SeverityLevel
  urgentBanner: {
    headline: string
    subtext: string
  }
  /** Optional quick questions that refine guidance without blocking immediate DO NOW steps */
  triageQuestions: TriageQuestion[]
  triageAdvisories: TriageAdvisory[]
  /** SECTION 01 — DO NOW */
  doNow: ActionStep[]
  /** SECTION 02 — SAVE EVIDENCE */
  evidenceChecklist: EvidenceItem[]
  evidenceGlobalWarning?: string
  /** SECTION 03 — REPORT */
  reportingChannels: ReportingChannel[]
  relevantHelplineIds: string[]
  /** SECTION 04 — IF NO RESPONSE */
  fallbackRoutes: FallbackRoute[]
  /** SECTION 05 — SECURE YOURSELF */
  secureYourself: SecureStep[]
  /** SECTION 06 — NEXT STEPS */
  nextSteps: RecoveryStep[]
  /** Referenced source IDs from centralized source registry */
  sourceIds: string[]
  lastReviewed: string
}
