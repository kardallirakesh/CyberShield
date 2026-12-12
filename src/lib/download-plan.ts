import type { HelplineRecord, IncidentGuide } from '../types/incident'
import type { ResolvedIncidentPlan } from '../services/incident-engine'

export function downloadActionPlanText(
  guide: IncidentGuide,
  plan: ResolvedIncidentPlan,
  helplines: HelplineRecord[],
) {
  const lines: string[] = [
    '============================================================',
    `CYBERSHIELD ACTION PLAN — ${guide.title.toUpperCase()}`,
    `Last Reviewed: ${guide.lastReviewed}`,
    '============================================================',
    '',
    `URGENT NOTICE: ${guide.urgentBanner.headline}`,
    guide.urgentBanner.subtext,
    '',
    'SECTION 01 — DO NOW',
    '------------------------------------------------------------',
    ...plan.doNow.map(
      (s, i) =>
        `${i + 1}. ${s.title}\n   ${s.instruction}${s.warning ? `\n   [WARNING] ${s.warning}` : ''}`,
    ),
    '',
    'SECTION 02 — SAVE EVIDENCE',
    '------------------------------------------------------------',
    ...(guide.evidenceGlobalWarning ? [`[IMPORTANT] ${guide.evidenceGlobalWarning}`, ''] : []),
    ...plan.evidenceChecklist.map((e) => `[ ] ${e.label}\n    ${e.detail}`),
    '',
    'SECTION 03 — REPORT (OFFICIAL CHANNELS & HELPLINES)',
    '------------------------------------------------------------',
    ...helplines.map((h) => `* Helpline ${h.number} — ${h.name} (${h.availability}): ${h.whenToCall}`),
    '',
    ...plan.reportingChannels.map(
      (c) =>
        `* ${c.name} (${c.jurisdictionLabel})${c.url ? `\n  URL: ${c.url}` : ''}${c.phone ? `\n  Phone: ${c.phone}` : ''}${c.email ? `\n  Email: ${c.email}` : ''}\n  ${c.description}`,
    ),
    '',
    'SECTION 04 — IF NO RESPONSE (BACKUP ROUTES)',
    '------------------------------------------------------------',
    ...guide.fallbackRoutes.map(
      (f) =>
        `Condition: ${f.failureConditionLabel}\n  Alternative: ${f.alternativeRouteTitle}\n  ${f.alternativeSteps.map((st) => `- ${st}`).join('\n  ')}\n  Escalation: ${f.escalationRouteTitle}\n  ${f.escalationSteps.map((st) => `- ${st}`).join('\n  ')}\n  Note: ${f.caveat}`,
    ),
    '',
    'SECTION 05 — SECURE YOURSELF',
    '------------------------------------------------------------',
    ...plan.secureYourself.map((s) => `[ ] ${s.title}: ${s.instruction}`),
    '',
    'SECTION 06 — NEXT STEPS & RECOVERY',
    '------------------------------------------------------------',
    ...plan.nextSteps.map((n, i) => `${i + 1}. ${n.title}\n   ${n.instruction}`),
    '',
    '============================================================',
    'Generated locally in your browser by CYBERSHIELD. No personal data was collected.',
  ]

  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `cybershield-${guide.slug}-action-plan.txt`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
