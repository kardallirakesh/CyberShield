import { ChevronDown, ChevronUp, ExternalLink, Info, Mail, PhoneCall, WifiOff } from 'lucide-react'
import { useState } from 'react'
import { getDomainLabel, getSafeHref } from '../../lib/safe-url'
import { cn } from '../../lib/utils'
import { Badge } from '../ui/badge'
import type { HelplineRecord, ReportingChannel } from '../../types/incident'

interface ReportingSectionProps {
  channels: ReportingChannel[]
  helplines: HelplineRecord[]
  highlightedChannelIds: Set<string>
  isOnline: boolean
}

export function ReportingSection({
  channels,
  helplines,
  highlightedChannelIds,
  isOnline,
}: ReportingSectionProps) {
  const [expandedPrep, setExpandedPrep] = useState<Record<string, boolean>>({})

  const toggleDetails = (id: string) => {
    setExpandedPrep((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <section id="section-03" className="space-y-6">
      <div>
        <span className="text-[13px] font-semibold text-blue-400 block">
          Section 03 — Report
        </span>
        <h2 className="text-2xl font-semibold text-white sm:text-3xl print-text-dark">
          Official Portals, Platforms &amp; Helplines
        </h2>
        <p className="mt-1.5 text-[16px] text-slate-300">
          Use direct verified links below. Indian government portals and international non-profit tools are clearly labeled.
        </p>
      </div>

      {!isOnline && (
        <div className="flex items-start gap-2.5 rounded-xl border border-amber-400/35 bg-amber-950/25 p-4 text-[14px] text-amber-100">
          <WifiOff className="h-5 w-5 shrink-0 text-amber-400 mt-0.5" aria-hidden="true" />
          <span>
            You are currently offline. External reporting URLs require internet connectivity, while Indian helpline
            numbers below can be dialed by phone.
          </span>
        </div>
      )}

      {/* Helplines Strip */}
      {helplines.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-[15px] font-semibold text-slate-200">
            Verified Helplines
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {helplines.map((h) => (
              <div
                key={h.id}
                className="rounded-2xl border border-white/10 bg-[#121824] p-5 flex flex-col justify-between gap-4 print-card"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[13px] font-medium text-blue-300">{h.jurisdiction}</span>
                      <h4 className="text-[17px] font-semibold text-white print-text-dark">{h.name}</h4>
                    </div>
                    {h.telHref ? (
                      <a
                        href={h.telHref}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-[15px] font-semibold text-white hover:bg-blue-500 transition-colors"
                      >
                        <PhoneCall className="h-4 w-4" aria-hidden="true" />
                        <span>{h.number}</span>
                      </a>
                    ) : (
                      <span className="rounded-lg bg-slate-800 px-3.5 py-2 text-[15px] font-semibold text-white">
                        {h.number}
                      </span>
                    )}
                  </div>
                  <p className="text-[14px] text-slate-300 leading-relaxed">{h.whenToCall}</p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 text-[13px] text-slate-400">
                  <span>{h.availability}</span>
                  <span>Verified: {h.lastVerified}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Reporting Channels */}
      <div className="space-y-4">
        <h3 className="text-[15px] font-semibold text-slate-200">
          Reporting &amp; Takedown Portals
        </h3>

        {channels.map((ch) => {
          const safeUrl = ch.url ? getSafeHref(ch.url) : undefined
          const isHighlighted = highlightedChannelIds.has(ch.id)
          const isExpanded = expandedPrep[ch.id] ?? Boolean(ch.isPrimary || isHighlighted)

          return (
            <div
              key={ch.id}
              className={cn(
                'rounded-2xl border bg-[#121824] p-5 sm:p-6 space-y-4 print-card',
                isHighlighted
                  ? 'border-blue-400/50 bg-[#152036]'
                  : 'border-white/10',
              )}
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant={ch.category === 'government' ? 'default' : 'neutral'}>
                      {ch.jurisdictionLabel}
                    </Badge>
                    {ch.isPrimary && <Badge variant="success">Primary Route</Badge>}
                    {isHighlighted && <Badge variant="warning">Recommended for your case</Badge>}
                  </div>

                  <h4 className="text-[18px] font-semibold text-white print-text-dark">
                    {ch.name}
                  </h4>
                  <p className="text-[15px] text-slate-300 leading-relaxed">{ch.description}</p>
                </div>

                <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-end gap-2 shrink-0 w-full sm:w-auto">
                  {safeUrl && (
                    <a
                      href={safeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full sm:w-auto justify-center items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-[14px] font-semibold text-white hover:bg-blue-500 transition-colors break-words text-center"
                    >
                      <span>Open {getDomainLabel(safeUrl)}</span>
                      <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>
                  )}
                  {ch.email && (
                    <a
                      href={`mailto:${ch.email}`}
                      className="inline-flex w-full sm:w-auto justify-center items-center gap-1.5 rounded-lg border border-white/15 bg-[#0b101b] px-3.5 py-2 text-[13px] font-medium text-slate-200 hover:bg-white/10 break-all"
                    >
                      <Mail className="h-4 w-4 text-blue-400 shrink-0" aria-hidden="true" />
                      <span>{ch.email}</span>
                    </a>
                  )}
                </div>
              </div>

              {ch.eligibility && (
                <div className="flex items-start gap-2.5 rounded-xl border border-blue-400/25 bg-blue-950/20 p-3.5 text-[14px] text-blue-100">
                  <Info className="h-4 w-4 shrink-0 text-blue-400 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong>Eligibility:</strong> {ch.eligibility}
                  </span>
                </div>
              )}

              <div>
                <button
                  type="button"
                  onClick={() => toggleDetails(ch.id)}
                  aria-expanded={isExpanded}
                  className="inline-flex items-center gap-1.5 text-[14px] font-medium text-blue-400 hover:text-blue-300 cursor-pointer no-print"
                >
                  {isExpanded ? (
                    <>
                      <ChevronUp className="h-4 w-4" aria-hidden="true" />
                      <span>Hide preparation &amp; submission steps</span>
                    </>
                  ) : (
                    <>
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                      <span>Show what to prepare &amp; how to submit</span>
                    </>
                  )}
                </button>

                {isExpanded && (
                  <div className="mt-4 grid gap-5 border-t border-white/10 pt-4 sm:grid-cols-2 text-[14px] sm:text-[15px]">
                    <div>
                      <h5 className="font-semibold text-white mb-2">Prepare before reporting</h5>
                      <ul className="list-disc pl-5 space-y-1.5 text-slate-300">
                        {ch.prepareBeforeReporting.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h5 className="font-semibold text-white mb-2">How to submit</h5>
                      <ol className="list-decimal pl-5 space-y-1.5 text-slate-300">
                        {ch.submissionSteps.map((step, idx) => (
                          <li key={idx}>{step}</li>
                        ))}
                      </ol>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
