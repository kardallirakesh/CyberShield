import { ActionChecklist } from './ActionChecklist'
import { EvidenceChecklist } from './EvidenceChecklist'
import { FallbackAssistance } from './FallbackAssistance'
import { RecoverySection } from './RecoverySection'
import { ReportingSection } from './ReportingSection'
import { SourceReferences } from './SourceReferences'
import { Separator } from '../ui/separator'
import type { ResolvedIncidentPlan } from '../../services/incident-engine'
import type { HelplineRecord, IncidentGuide } from '../../types/incident'

interface ActionPlanProps {
  guide: IncidentGuide
  plan: ResolvedIncidentPlan
  helplines: HelplineRecord[]
  completedIds: Record<string, boolean>
  onToggleItem: (id: string) => void
  isOnline: boolean
}

const SECTION_LINKS = [
  { id: 'section-01', label: '01 Do Now' },
  { id: 'section-02', label: '02 Evidence' },
  { id: 'section-03', label: '03 Report' },
  { id: 'section-04', label: '04 Backup' },
  { id: 'section-05', label: '05 Secure' },
  { id: 'section-06', label: '06 Next Steps' },
]

export function ActionPlan({
  guide,
  plan,
  helplines,
  completedIds,
  onToggleItem,
  isOnline,
}: ActionPlanProps) {
  return (
    <div className="space-y-10">
      {/* Quick Jump Nav */}
      <nav
        aria-label="Action plan sections"
        className="grid grid-cols-2 min-[380px]:grid-cols-3 sm:flex sm:flex-wrap items-center gap-1.5 rounded-xl border border-white/10 bg-[#121824] p-2 no-print"
      >
        {SECTION_LINKS.map((sec) => (
          <a
            key={sec.id}
            href={`#${sec.id}`}
            className="rounded-lg px-3 py-2 text-center sm:text-left text-[13px] sm:text-[14px] font-medium text-slate-300 hover:bg-white/10 hover:text-white transition-colors"
          >
            {sec.label}
          </a>
        ))}
      </nav>

      {/* SECTION 01 — DO NOW */}
      <ActionChecklist
        steps={plan.doNow}
        completedIds={completedIds}
        highlightedIds={plan.highlightedActionIds}
        onToggle={onToggleItem}
      />

      <Separator />

      {/* SECTION 02 — SAVE EVIDENCE */}
      <EvidenceChecklist
        items={plan.evidenceChecklist}
        globalWarning={guide.evidenceGlobalWarning}
        completedIds={completedIds}
        onToggle={onToggleItem}
      />

      <Separator />

      {/* SECTION 03 — REPORT */}
      <ReportingSection
        channels={plan.reportingChannels}
        helplines={helplines}
        highlightedChannelIds={plan.highlightedChannelIds}
        isOnline={isOnline}
      />

      <Separator />

      {/* SECTION 04 — IF NO RESPONSE */}
      <FallbackAssistance routes={guide.fallbackRoutes} />

      <Separator />

      {/* SECTION 05 & 06 — SECURE YOURSELF & NEXT STEPS */}
      <RecoverySection
        secureSteps={plan.secureYourself}
        nextSteps={plan.nextSteps}
        completedIds={completedIds}
        onToggle={onToggleItem}
      />

      {/* SOURCE REGISTRY */}
      <SourceReferences sourceIds={guide.sourceIds} />
    </div>
  )
}
