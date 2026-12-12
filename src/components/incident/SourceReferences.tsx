import { AlertTriangle, CheckCircle2, ExternalLink } from 'lucide-react'
import { getSafeHref } from '../../lib/safe-url'
import { getValidatedSources } from '../../services/source-validation'
import { Badge } from '../ui/badge'

interface SourceReferencesProps {
  sourceIds: string[]
}

const JURISDICTION_LABELS = {
  'india-govt': 'Indian Government',
  'india-regulator': 'Indian Regulator',
  'platform-official': 'Official Platform Docs',
  'international-safety': 'International NGO / Non-Profit',
} as const

export function SourceReferences({ sourceIds }: SourceReferencesProps) {
  const sources = getValidatedSources(sourceIds)
  const hasReviewNeeded = sources.some((s) => s.status === 'needs-review' || s.isStale)

  return (
    <section id="sources" className="rounded-2xl border border-white/10 bg-[#121824] p-6 space-y-5 print-card">
      <div>
        <h2 className="text-[20px] font-semibold text-white print-text-dark">
          Verified Source References &amp; Audit Dates
        </h2>
        <p className="text-[14px] text-slate-400 mt-1">
          Official portals, platform help centers, and safety services cited in this response guide.
        </p>
      </div>

      {hasReviewNeeded && (
        <div className="flex items-start gap-2.5 rounded-xl border border-amber-400/35 bg-amber-950/25 p-3.5 text-[14px] text-amber-100">
          <AlertTriangle className="h-4 w-4 shrink-0 text-amber-400 mt-0.5" aria-hidden="true" />
          <span>
            One or more external sources below are flagged for periodic re-verification. Confirm current portal rules
            directly on the official site before relying on eligibility timelines.
          </span>
        </div>
      )}

      <div className="grid gap-3.5 sm:grid-cols-2">
        {sources.map((src) => {
          const safeUrl = src.isUrlSafe ? getSafeHref(src.url) : undefined
          return (
            <div
              key={src.id}
              className="rounded-xl border border-white/10 bg-[#0b101b] p-4 text-[14px] space-y-2 print-card"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-1.5">
                  <Badge variant={src.jurisdiction === 'international-safety' ? 'warning' : 'neutral'}>
                    {JURISDICTION_LABELS[src.jurisdiction]}
                  </Badge>
                  <h3 className="text-[16px] font-semibold text-white print-text-dark">{src.title}</h3>
                </div>
                {src.status === 'verified' && !src.isStale ? (
                  <span className="inline-flex items-center gap-1 text-[13px] text-emerald-400 shrink-0">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Verified
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[13px] text-amber-300 shrink-0">
                    <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                    Needs Review
                  </span>
                )}
              </div>

              <p className="text-slate-400 text-[13px]">{src.organization}</p>
              {src.eligibility && <p className="text-slate-300 text-[13px]">Eligibility: {src.eligibility}</p>}

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[13px]">
                {safeUrl ? (
                  <a
                    href={safeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-blue-400 hover:text-blue-300 hover:underline break-all"
                  >
                    <span>{safeUrl}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="text-red-300">Unsafe URL blocked</span>
                )}
                <span className="text-slate-400">Checked: {src.lastVerified}</span>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
