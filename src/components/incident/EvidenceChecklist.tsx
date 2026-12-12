import { AlertTriangle, FileCheck2 } from 'lucide-react'
import { Badge } from '../ui/badge'
import { Checkbox } from '../ui/checkbox'
import { cn } from '../../lib/utils'
import type { EvidenceItem } from '../../types/incident'

interface EvidenceChecklistProps {
  items: EvidenceItem[]
  globalWarning?: string
  completedIds: Record<string, boolean>
  onToggle: (id: string) => void
}

export function EvidenceChecklist({
  items,
  globalWarning,
  completedIds,
  onToggle,
}: EvidenceChecklistProps) {
  const doneCount = items.filter((i) => completedIds[i.id]).length

  return (
    <section id="section-02" className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[13px] font-semibold text-blue-400 block">
            Section 02 — Save Evidence
          </span>
          <h2 className="text-2xl font-semibold text-white sm:text-3xl print-text-dark">
            Evidence Preservation Checklist
          </h2>
        </div>
        <Badge variant={doneCount === items.length && items.length > 0 ? 'success' : 'neutral'}>
          {doneCount}/{items.length} saved
        </Badge>
      </div>

      {globalWarning && (
        <div className="flex items-start gap-3 rounded-xl border border-red-400/35 bg-red-950/25 p-4 text-[15px] text-red-100">
          <AlertTriangle className="h-5 w-5 shrink-0 text-red-400 mt-0.5" aria-hidden="true" />
          <span>{globalWarning}</span>
        </div>
      )}

      <div className="space-y-3.5">
        {items.map((item) => {
          const isDone = Boolean(completedIds[item.id])
          return (
            <div
              key={item.id}
              className={cn(
                'rounded-2xl border p-5 transition-colors print-card',
                isDone
                  ? 'border-emerald-500/35 bg-emerald-950/15'
                  : 'border-white/10 bg-[#121824]',
              )}
            >
              <div className="flex items-start gap-4">
                <div className="pt-0.5 no-print">
                  <Checkbox
                    checked={isDone}
                    onCheckedChange={() => onToggle(item.id)}
                    aria-label={`Mark evidence collected: ${item.label}`}
                  />
                </div>
                <div className="flex-1 space-y-1.5">
                  <div className="flex items-center gap-2">
                    <FileCheck2
                      className={cn('h-4 w-4 shrink-0', isDone ? 'text-emerald-400' : 'text-blue-400')}
                      aria-hidden="true"
                    />
                    <h3
                      className={cn(
                        'text-[17px] font-semibold print-text-dark',
                        isDone ? 'text-emerald-200 line-through decoration-emerald-500/60' : 'text-white',
                      )}
                    >
                      {item.label}
                    </h3>
                  </div>
                  <p className="text-[15px] text-slate-300 leading-relaxed print-text-dark">{item.detail}</p>
                  <p className="text-[14px] text-slate-400">
                    <strong className="text-slate-200">Why it matters:</strong> {item.whyItMatters}
                  </p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
