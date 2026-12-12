import type {
  ActionStep,
  EvidenceItem,
  IncidentGuide,
  RecoveryStep,
  ReportingChannel,
  SecureStep,
  TriageAdvisory,
} from '../types/incident'

export type TriageAnswers = Record<string, string>

export function matchesCondition(
  appliesWhen: Record<string, string[]> | undefined,
  answers: TriageAnswers,
): boolean {
  if (!appliesWhen) return true

  for (const [questionId, allowedValues] of Object.entries(appliesWhen)) {
    const selected = answers[questionId]
    // If user hasn't answered this question yet (skipped), keep general/safe steps visible unless strictly conditional
    if (!selected) return false
    if (!allowedValues.includes(selected)) return false
  }
  return true
}

/**
 * When a user skips a question, we still show universal steps (those without appliesWhen)
 * AND if a step has appliesWhen, we show it only when matching OR if no answers were chosen yet?
 * Better:
 * - If user skipped (no answer for that question), show all universal steps plus clearly tagged conditional steps
 *   OR filter strictly when answered so unanswered general view stays clean and safe.
 * Specifically for intimate image abuse: StopNCII (18+) and Take It Down (<18) are both important if age wasn't answered!
 * So if a question is unanswered, we include items where `appliesWhen` references that unanswered question,
 * tagged with their condition, and hide them ONLY when the user explicitly selects a conflicting answer!
 */
export function isApplicableOrUnanswered(
  appliesWhen: Record<string, string[]> | undefined,
  answers: TriageAnswers,
): boolean {
  if (!appliesWhen) return true

  for (const [questionId, allowedValues] of Object.entries(appliesWhen)) {
    const selected = answers[questionId]
    if (selected && !allowedValues.includes(selected)) {
      return false
    }
  }
  return true
}

export interface ResolvedIncidentPlan {
  advisories: TriageAdvisory[]
  doNow: ActionStep[]
  evidenceChecklist: EvidenceItem[]
  reportingChannels: ReportingChannel[]
  secureYourself: SecureStep[]
  nextSteps: RecoveryStep[]
  highlightedActionIds: Set<string>
  highlightedChannelIds: Set<string>
}

export function resolveIncidentPlan(
  guide: IncidentGuide,
  answers: TriageAnswers,
): ResolvedIncidentPlan {
  const advisories = guide.triageAdvisories.filter((adv) =>
    matchesCondition(adv.appliesWhen, answers),
  )

  const highlightedActionIds = new Set<string>()
  const highlightedChannelIds = new Set<string>()

  for (const adv of advisories) {
    adv.highlightedActionIds?.forEach((id) => highlightedActionIds.add(id))
    adv.highlightedChannelIds?.forEach((id) => highlightedChannelIds.add(id))
  }

  return {
    advisories,
    doNow: guide.doNow.filter((step) => isApplicableOrUnanswered(step.appliesWhen, answers)),
    evidenceChecklist: guide.evidenceChecklist.filter((item) =>
      isApplicableOrUnanswered(item.appliesWhen, answers),
    ),
    reportingChannels: guide.reportingChannels.filter((ch) =>
      isApplicableOrUnanswered(ch.appliesWhen, answers),
    ),
    secureYourself: guide.secureYourself.filter((step) =>
      isApplicableOrUnanswered(step.appliesWhen, answers),
    ),
    nextSteps: guide.nextSteps.filter((step) =>
      isApplicableOrUnanswered(step.appliesWhen, answers),
    ),
    highlightedActionIds,
    highlightedChannelIds,
  }
}
