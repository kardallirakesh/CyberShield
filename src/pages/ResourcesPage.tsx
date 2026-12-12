import { useState } from 'react'
import { AlertTriangle, ArrowLeft, CheckCircle2, ExternalLink, PhoneCall, WifiOff } from 'lucide-react'
import { Badge } from '../components/ui/badge'
import { LAST_REGISTRY_AUDIT } from '../data/sources'
import { getSafeHref } from '../lib/safe-url'
import { cn } from '../lib/utils'
import { getAllHelplines, getAllValidatedSources } from '../services/source-validation'
import type { SourceJurisdiction } from '../types/incident'

interface ResourcesPageProps {
  onNavigate: (to: string) => void
  isOnline: boolean
}

type FilterTab = 'all' | SourceJurisdiction

const FILTER_TABS: { id: FilterTab; label: string }[] = [
  { id: 'all', label: 'All Verified Sources' },
  { id: 'india-govt', label: 'India Govt Portals' },
  { id: 'india-regulator', label: 'RBI / Financial' },
  { id: 'international-safety', label: 'International Safety NGOs' },
  { id: 'platform-official', label: 'Social & Email Platforms' },
]

export function ResourcesPage({ onNavigate, isOnline }: ResourcesPageProps) {
  const [filter, setFilter] = useState<FilterTab>('all')
  const helplines = getAllHelplines()
  const sources = getAllValidatedSources()

  const filteredSources =
    filter === 'all' ? sources : sources.filter((s) => s.jurisdiction === filter)

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-14 space-y-10 sm:space-y-12">
      <div className="space-y-3">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="inline-flex items-center gap-2 text-[15px] font-medium text-slate-300 hover:text-white cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </button>

        <h1 className="text-3xl font-semibold text-white sm:text-4xl">
          Official India Resources &amp; Reporting Directory
        </h1>
        <p className="max-w-3xl text-[17px] text-slate-300 leading-relaxed">
          Verified government portals, RBI grievance redressal, national helplines, official platform recovery links,
          and international non-profit image-protection services. Audit date: <strong>{LAST_REGISTRY_AUDIT}</strong>.
        </p>

        {!isOnline && (
          <div className="flex items-start gap-2.5 rounded-xl border border-amber-400/35 bg-amber-950/25 p-4 text-[14px] text-amber-100">
            <WifiOff className="h-5 w-5 shrink-0 text-amber-400 mt-0.5" aria-hidden="true" />
            <span>
              Offline mode: helpline numbers can be dialed via mobile network; external links below require an internet
              connection.
            </span>
          </div>
        )}
      </div>

      {/* Helplines Directory */}
      <section className="space-y-5">
        <h2 className="text-2xl font-semibold text-white">Verified National &amp; Support Helplines (India)</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {helplines.map((h) => (
            <div
              key={h.id}
              className="rounded-2xl border border-white/10 bg-[#121824] p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <Badge variant={h.availabilityVerified ? 'default' : 'warning'}>
                    {h.jurisdiction}
                  </Badge>
                  {h.telHref && (
                    <a
                      href={h.telHref}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-1.5 text-[15px] font-semibold text-white hover:bg-blue-500"
                    >
                      <PhoneCall className="h-4 w-4" aria-hidden="true" />
                      <span>{h.number}</span>
                    </a>
                  )}
                </div>
                <h3 className="text-[18px] font-semibold text-white">{h.name}</h3>
                <p className="text-[13px] font-medium text-blue-300">{h.scope}</p>
                <p className="text-[15px] text-slate-300 leading-relaxed">{h.whenToCall}</p>
              </div>

              <div className="border-t border-white/10 pt-3 text-[13px] text-slate-400 space-y-1">
                <div className="flex items-center gap-1.5">
                  {!h.availabilityVerified && (
                    <AlertTriangle className="h-4 w-4 text-amber-400 shrink-0" aria-hidden="true" />
                  )}
                  <span className={!h.availabilityVerified ? 'text-amber-200' : 'text-slate-300'}>
                    Hours: {h.availability}
                  </span>
                </div>
                <div>Last verified: {h.lastVerified}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Portals & Platform Links */}
      <section className="space-y-5">
        <div>
          <h2 className="text-2xl font-semibold text-white">Official Portals &amp; Platform Documentation</h2>
          <p className="text-[15px] text-slate-400 mt-1">
            International services (StopNCII.org, Take It Down) are clearly separated from Indian government portals.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={cn(
                'rounded-lg border px-4 py-2 text-[14px] font-medium transition-colors cursor-pointer',
                filter === tab.id
                  ? 'border-blue-400 bg-blue-600/20 text-white'
                  : 'border-white/15 bg-[#121824] text-slate-300 hover:border-white/30 hover:text-white',
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {filteredSources.map((src) => {
            const safeUrl = src.isUrlSafe ? getSafeHref(src.url) : undefined
            const isIntl = src.jurisdiction === 'international-safety'
            return (
              <div
                key={src.id}
                className="rounded-2xl border border-white/10 bg-[#121824] p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge variant={isIntl ? 'warning' : 'default'}>
                      {src.jurisdiction === 'india-govt'
                        ? 'Indian Government'
                        : src.jurisdiction === 'india-regulator'
                          ? 'Indian Financial Regulator'
                          : src.jurisdiction === 'international-safety'
                            ? 'International Non-Profit (Non-Govt)'
                            : 'Official Platform Help'}
                    </Badge>
                    <span className="inline-flex items-center gap-1 text-[13px] text-emerald-400">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Verified {src.lastVerified}
                    </span>
                  </div>

                  <h3 className="text-[18px] font-semibold text-white">{src.title}</h3>
                  <p className="text-[13px] text-slate-400">{src.organization}</p>
                  <p className="text-[15px] text-slate-300 leading-relaxed">{src.notes}</p>
                  {src.eligibility && (
                    <p className="rounded-xl border border-white/10 bg-[#0b101b] p-3 text-[14px] text-slate-200">
                      <strong>Eligibility:</strong> {src.eligibility}
                    </p>
                  )}
                </div>

                <div className="border-t border-white/10 pt-3.5 flex items-center justify-between gap-2">
                  {safeUrl ? (
                    <a
                      href={safeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[15px] font-medium text-blue-400 hover:text-blue-300 hover:underline break-all"
                    >
                      <span>{safeUrl}</span>
                      <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="text-[14px] text-red-400">Blocked unsafe link</span>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </main>
  )
}
