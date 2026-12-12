import { useState } from 'react'
import { AlertTriangle, CheckCircle2 } from 'lucide-react'
import { getHowToGuide } from '../../data/how-to-guides'
import { cn } from '../../lib/utils'
import { Badge } from '../ui/badge'
import { Checkbox } from '../ui/checkbox'
import { HowToPanel, HowToTriggerButton } from './HowToPanel'
import type { ActionStep } from '../../types/incident'

interface ActionChecklistProps {
  steps: ActionStep[]
  completedIds: Record<string, boolean>
  highlightedIds: Set<string>
  onToggle: (id: string) => void
}

export function ActionChecklist({
  steps,
  completedIds,
  highlightedIds,
  onToggle,
}: ActionChecklistProps) {
  const [openHowTo, setOpenHowTo] = useState<Record<string, boolean>>({})
  const doneCount = steps.filter((s) => completedIds[s.id]).length

  const toggleHowTo = (id: string) => {
    setOpenHowTo((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <section id="section-01" className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[13px] font-semibold text-red-400 block">
            Section 01 — Do Now
          </span>
          <h2 className="text-2xl font-semibold text-white sm:text-3xl print-text-dark">
            Immediate Actions
          </h2>
        </div>
        <Badge variant={doneCount === steps.length && steps.length > 0 ? 'success' : 'neutral'}>
          {doneCount}/{steps.length} completed
        </Badge>
      </div>

      <ol className="space-y-3.5">
        {steps.map((step, index) => {
          const isDone = Boolean(completedIds[step.id])
          const isHighlighted = highlightedIds.has(step.id)
          const howToGuide = getHowToGuide(step.howToId)
          const isHowToOpen = Boolean(openHowTo[step.id])
          const panelId = `howto-action-${step.id}`

          return (
            <li
              key={step.id}
              className={cn(
                'rounded-2xl border p-4 sm:p-6 transition-colors print-card',
                isDone
                  ? 'border-emerald-500/35 bg-emerald-950/15'
                  : isHighlighted
                    ? 'border-blue-400/50 bg-[#152036]'
                    : 'border-white/10 bg-[#121824]',
              )}
            >
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="pt-0.5 no-print">
                  <Checkbox
                    checked={isDone}
                    onCheckedChange={() => onToggle(step.id)}
                    aria-label={`Mark step ${index + 1} completed: ${step.title}`}
                  />
                </div>

                <div className="flex-1 min-w-0 space-y-2.5">
                  <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-start sm:justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-[13px] text-slate-400">
                        <span className="font-semibold text-slate-200">Step {index + 1}</span>
                        <span>•</span>
                        <span>{step.kind === 'official-procedure' ? 'Official Procedure' : 'Safety Guidance'}</span>
                        {isHighlighted && !isDone && (
                          <>
                            <span>•</span>
                            <span className="font-medium text-blue-300">Recommended for your case</span>
                          </>
                        )}
                        {isDone && (
                          <>
                            <span>•</span>
                            <span className="inline-flex items-center gap-1 font-medium text-emerald-400">
                              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                              Done
                            </span>
                          </>
                        )}
                      </div>

                      <h3
                        className={cn(
                          'text-[18px] font-semibold leading-snug print-text-dark',
                          isDone ? 'text-emerald-200 line-through decoration-emerald-500/60' : 'text-white',
                        )}
                      >
                        {step.title}
                      </h3>
                    </div>

                    {howToGuide && (
                      <HowToTriggerButton
                        isOpen={isHowToOpen}
                        onToggleOpen={() => toggleHowTo(step.id)}
                        controlsId={panelId}
                      />
                    )}
                  </div>

                  <p className="text-[16px] text-slate-300 leading-relaxed print-text-dark">
                    {step.instruction}
                  </p>

                  {step.warning && (
                    <div className="flex items-start gap-2.5 rounded-xl border border-amber-400/30 bg-amber-950/25 p-3.5 text-[14px] text-amber-100">
                      <AlertTriangle className="h-4 w-4 shrink-0 text-amber-400 mt-0.5" aria-hidden="true" />
                      <span>{step.warning}</span>
                    </div>
                  )}

                  {howToGuide && (
                    <HowToPanel
                      id={panelId}
                      guide={howToGuide}
                      isOpen={isHowToOpen}
                      isCompleted={isDone}
                      onToggleCompleted={() => onToggle(step.id)}
                    />
                  )}
                </div>
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
