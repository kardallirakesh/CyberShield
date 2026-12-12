import { AlertTriangle, Check, ChevronDown, ChevronUp, Info, SlidersHorizontal, X } from 'lucide-react'
import { useState } from 'react'
import { cn } from '../../lib/utils'
import type { TriageAdvisory, TriageQuestion } from '../../types/incident'
import type { TriageAnswers } from '../../services/incident-engine'

interface TriageQuestionsProps {
  questions: TriageQuestion[]
  answers: TriageAnswers
  advisories: TriageAdvisory[]
  onSelectAnswer: (questionId: string, value: string) => void
  onResetAnswers: () => void
}

export function TriageQuestions({
  questions,
  answers,
  advisories,
  onSelectAnswer,
  onResetAnswers,
}: TriageQuestionsProps) {
  const [expanded, setExpanded] = useState(true)
  const answeredCount = Object.keys(answers).length

  if (questions.length === 0) return null

  return (
    <div className="space-y-3 no-print">
      <div className="rounded-2xl border border-white/10 bg-[#121824]">
        <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-4 sm:px-6">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            className="flex items-center gap-2.5 text-left cursor-pointer"
          >
            <SlidersHorizontal className="h-4 w-4 text-blue-400 shrink-0" aria-hidden="true" />
            <div>
              <span className="text-[16px] font-semibold text-white">
                Optional: Tailor steps to your case
              </span>
              <span className="ml-2 text-[14px] text-slate-400">
                ({answeredCount}/{questions.length} answered — skip anytime, Section 01 is ready below)
              </span>
            </div>
            {expanded ? (
              <ChevronUp className="h-4 w-4 text-slate-400 ml-1" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4 text-slate-400 ml-1" aria-hidden="true" />
            )}
          </button>

          {answeredCount > 0 && (
            <button
              type="button"
              onClick={onResetAnswers}
              className="inline-flex items-center gap-1 text-[14px] font-medium text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
              <span>Clear answers</span>
            </button>
          )}
        </div>

        {expanded && (
          <div className="border-t border-white/10 px-5 py-5 sm:px-6 space-y-5">
            {questions.map((q, idx) => {
              const selected = answers[q.id]
              return (
                <fieldset key={q.id} className="space-y-2.5">
                  <legend className="text-[16px] font-medium text-white">
                    {idx + 1}. {q.question}
                  </legend>
                  {q.helperText && (
                    <p className="text-[14px] text-slate-400">{q.helperText}</p>
                  )}
                  <div className="flex flex-wrap gap-2.5 pt-0.5">
                    {q.options.map((opt) => {
                      const isSelected = selected === opt.value
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => onSelectAnswer(q.id, isSelected ? '' : opt.value)}
                          aria-pressed={isSelected}
                          className={cn(
                            'inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-[14px] sm:text-[15px] font-medium transition-colors text-left cursor-pointer',
                            isSelected
                              ? 'border-blue-400 bg-blue-600/20 text-white'
                              : 'border-white/15 bg-[#0b101b] text-slate-300 hover:border-white/30 hover:text-white',
                          )}
                        >
                          {isSelected && <Check className="h-4 w-4 text-blue-400 shrink-0" aria-hidden="true" />}
                          <span>{opt.label}</span>
                        </button>
                      )
                    })}
                  </div>
                </fieldset>
              )
            })}
          </div>
        )}
      </div>

      {/* Dynamic Case Advisories */}
      {advisories.length > 0 && (
        <div className="space-y-3">
          {advisories.map((adv) => {
            const isCrit = adv.tone === 'critical'
            const isWarn = adv.tone === 'warning'
            return (
              <div
                key={adv.id}
                role="status"
                className={cn(
                  'rounded-xl border p-4 sm:p-5 text-[15px]',
                  isCrit && 'border-red-400/35 bg-red-950/30 text-red-100',
                  isWarn && 'border-amber-400/35 bg-amber-950/25 text-amber-100',
                  !isCrit && !isWarn && 'border-blue-400/35 bg-blue-950/25 text-blue-100',
                )}
              >
                <div className="flex items-start gap-3">
                  {isCrit || isWarn ? (
                    <AlertTriangle
                      className={cn('h-5 w-5 shrink-0 mt-0.5', isCrit ? 'text-red-400' : 'text-amber-400')}
                      aria-hidden="true"
                    />
                  ) : (
                    <Info className="h-5 w-5 shrink-0 text-blue-400 mt-0.5" aria-hidden="true" />
                  )}
                  <div>
                    <p className="font-semibold text-white">{adv.title}</p>
                    <p className="mt-1 text-[15px] leading-relaxed opacity-95">{adv.summary}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
