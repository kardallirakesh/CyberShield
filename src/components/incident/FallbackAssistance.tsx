import { useState } from 'react'
import { AlertCircle, ArrowUpRight, ChevronRight, LifeBuoy, PhoneCall } from 'lucide-react'
import { getDomainLabel, getSafeHref } from '../../lib/safe-url'
import { cn } from '../../lib/utils'
import { Button } from '../ui/button'
import type { FallbackRoute } from '../../types/incident'

interface FallbackAssistanceProps {
  routes: FallbackRoute[]
}

export function FallbackAssistance({ routes }: FallbackAssistanceProps) {
  const [opened, setOpened] = useState(false)
  const [selectedRouteId, setSelectedRouteId] = useState<string>(routes[0]?.id ?? '')

  if (routes.length === 0) return null

  const activeRoute = routes.find((r) => r.id === selectedRouteId) ?? routes[0]
  const altUrl = activeRoute.alternativeUrl ? getSafeHref(activeRoute.alternativeUrl) : undefined
  const escUrl = activeRoute.escalationUrl ? getSafeHref(activeRoute.escalationUrl) : undefined

  const handleToggleTrigger = () => {
    setOpened(true)
    const el = document.getElementById('backup-engine-panel')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    }
  }

  return (
    <section id="section-04" className="space-y-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="text-[13px] font-semibold text-amber-400 block">
            Section 04 — If No Response
          </span>
          <h2 className="text-2xl font-semibold text-white sm:text-3xl print-text-dark">
            Backup Assistance &amp; Escalation Routes
          </h2>
          <p className="mt-1.5 text-[16px] text-slate-300">
            If a helpline is busy, a website fails, or a platform ignores your report, switch to an alternative route immediately.
          </p>
        </div>

        <Button
          type="button"
          variant="warning"
          size="lg"
          onClick={handleToggleTrigger}
          className="w-full sm:w-auto shrink-0 whitespace-normal text-center h-auto min-h-12 py-3 px-5 font-semibold no-print"
        >
          <LifeBuoy className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>THIS DIDN&apos;T WORK — SHOW ALTERNATIVE STEPS</span>
        </Button>
      </div>

      <div
        id="backup-engine-panel"
        className={cn(
          'rounded-2xl border bg-[#121824] p-5 sm:p-7 space-y-5 print-card',
          opened ? 'border-amber-400/45' : 'border-white/10',
        )}
      >
        {/* Failure Condition Selector */}
        <div className="space-y-2.5">
          <p className="text-[14px] font-semibold text-amber-200">
            Select what went wrong:
          </p>
          <div className="flex flex-wrap gap-2.5">
            {routes.map((route) => {
              const active = route.id === activeRoute.id
              return (
                <button
                  key={route.id}
                  type="button"
                  onClick={() => {
                    setOpened(true)
                    setSelectedRouteId(route.id)
                  }}
                  aria-pressed={active}
                  className={cn(
                    'inline-flex max-w-full items-center gap-2 rounded-lg border px-3.5 py-2.5 text-[14px] font-medium text-left whitespace-normal transition-colors cursor-pointer',
                    active
                      ? 'border-amber-400 bg-amber-500/20 text-white'
                      : 'border-white/15 bg-[#0b101b] text-slate-300 hover:border-white/30 hover:text-white',
                  )}
                >
                  <ChevronRight
                    className={cn('h-4 w-4 shrink-0', active ? 'text-amber-300' : 'text-slate-500')}
                    aria-hidden="true"
                  />
                  <span>{route.failureConditionLabel}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Active Fallback Details */}
        <div className="space-y-5 border-t border-white/10 pt-5">
          <div className="rounded-xl border border-white/10 bg-[#0b101b] p-4 text-[14px] sm:text-[15px]">
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <span className="text-slate-400 block text-[13px]">Primary Channel Attempted</span>
                <strong className="text-white">{activeRoute.primaryChannelRef}</strong>
              </div>
              <div>
                <span className="text-slate-400 block text-[13px]">Failure Condition</span>
                <strong className="text-amber-200">{activeRoute.failureSummary}</strong>
              </div>
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            {/* Alternative Route */}
            <div className="rounded-xl border border-blue-400/25 bg-[#0b101b] p-5 space-y-3.5">
              <div>
                <span className="text-[13px] font-semibold text-blue-300 block">
                  Alternative Route
                </span>
                <h3 className="text-[18px] font-semibold text-white mt-0.5">
                  {activeRoute.alternativeRouteTitle}
                </h3>
              </div>

              <ol className="list-decimal pl-5 space-y-2 text-[15px] text-slate-200">
                {activeRoute.alternativeSteps.map((step, i) => (
                  <li key={i} className="leading-relaxed">
                    {step}
                  </li>
                ))}
              </ol>

              <div className="flex flex-wrap gap-2 pt-1">
                {altUrl && (
                  <a
                    href={altUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-[14px] font-medium text-white hover:bg-blue-500"
                  >
                    <span>Open {getDomainLabel(altUrl)}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
                {activeRoute.alternativePhone && (
                  <a
                    href={`tel:${activeRoute.alternativePhone}`}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-red-600 px-3.5 py-2 text-[14px] font-medium text-white hover:bg-red-500"
                  >
                    <PhoneCall className="h-4 w-4" aria-hidden="true" />
                    <span>Call {activeRoute.alternativePhone}</span>
                  </a>
                )}
              </div>
            </div>

            {/* Escalation Route */}
            <div className="rounded-xl border border-red-400/25 bg-[#0b101b] p-5 space-y-3.5">
              <div>
                <span className="text-[13px] font-semibold text-red-300 block">
                  Escalation Route
                </span>
                <h3 className="text-[18px] font-semibold text-white mt-0.5">
                  {activeRoute.escalationRouteTitle}
                </h3>
              </div>

              <ol className="list-decimal pl-5 space-y-2 text-[15px] text-slate-200">
                {activeRoute.escalationSteps.map((step, i) => (
                  <li key={i} className="leading-relaxed">
                    {step}
                  </li>
                ))}
              </ol>

              {escUrl && (
                <div className="pt-1">
                  <a
                    href={escUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-red-400/40 bg-red-600/20 px-3.5 py-2 text-[14px] font-medium text-red-100 hover:bg-red-600/35"
                  >
                    <span>Escalate on {getDomainLabel(escUrl)}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Required Evidence & Follow-up */}
          <div className="grid gap-4 sm:grid-cols-2 rounded-xl border border-white/10 bg-[#0b101b] p-5 text-[14px] sm:text-[15px]">
            <div>
              <h4 className="font-semibold text-white mb-2">Evidence needed for this backup route</h4>
              <ul className="list-disc pl-5 space-y-1.5 text-slate-300">
                {activeRoute.requiredEvidence.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-2">Follow-up instructions</h4>
              <ul className="list-disc pl-5 space-y-1.5 text-slate-300">
                {activeRoute.followUpInstructions.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Honest Caveat */}
          <div className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-[#0b101b] p-4 text-[14px] text-slate-300">
            <AlertCircle className="h-4 w-4 shrink-0 text-amber-400 mt-0.5" aria-hidden="true" />
            <span>
              <strong className="text-white">Important Reality Check:</strong> {activeRoute.caveat}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
