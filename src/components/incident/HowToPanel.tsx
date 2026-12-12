import { useId, useState } from 'react'
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  ExternalLink,
  Navigation,
} from 'lucide-react'
import { getSafeHref } from '../../lib/safe-url'
import { cn } from '../../lib/utils'
import { Button } from '../ui/button'
import type { HowToGuide } from '../../types/incident'

interface HowToTriggerProps {
  isOpen: boolean
  onToggleOpen: () => void
  controlsId: string
}

export function HowToTriggerButton({ isOpen, onToggleOpen, controlsId }: HowToTriggerProps) {
  return (
    <Button
      type="button"
      variant={isOpen ? 'secondary' : 'outline'}
      size="sm"
      onClick={onToggleOpen}
      aria-expanded={isOpen}
      aria-controls={controlsId}
      className="w-full sm:w-auto justify-center h-10 sm:h-9 px-3.5 gap-1.5 text-[14px] font-medium border-white/20 text-blue-300 hover:border-blue-400/50 hover:text-white no-print"
    >
      <BookOpen className="h-4 w-4 text-blue-400" aria-hidden="true" />
      <span>{isOpen ? 'Hide instructions' : 'How to do it'}</span>
      {isOpen ? (
        <ChevronUp className="h-4 w-4" aria-hidden="true" />
      ) : (
        <ChevronDown className="h-4 w-4" aria-hidden="true" />
      )}
    </Button>
  )
}

interface HowToPanelProps {
  id: string
  guide: HowToGuide
  isOpen: boolean
  isCompleted: boolean
  onToggleCompleted: () => void
}

export function HowToPanel({
  id,
  guide,
  isOpen,
  isCompleted,
  onToggleCompleted,
}: HowToPanelProps) {
  const headingId = useId()
  const [selectedPlatformIdx, setSelectedPlatformIdx] = useState(0)

  const platforms = guide.platforms ?? []
  const activePlatform = platforms[selectedPlatformIdx] ?? platforms[0]

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (platforms.length <= 1) return
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      setSelectedPlatformIdx((prev) => (prev + 1) % platforms.length)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      setSelectedPlatformIdx((prev) => (prev - 1 + platforms.length) % platforms.length)
    }
  }

  return (
    <div
      id={id}
      role="region"
      aria-labelledby={headingId}
      hidden={!isOpen}
      className={cn(
        'grid transition-[grid-template-rows,opacity] duration-200 ease-out no-print',
        isOpen ? 'grid-rows-[1fr] opacity-100 mt-4' : 'grid-rows-[0fr] opacity-0',
      )}
    >
      <div className="overflow-hidden">
        <div className="rounded-xl border border-white/15 bg-[#0b101b] p-4 sm:p-6 space-y-5">
          {/* Header */}
          <div className="space-y-1">
            <h4 id={headingId} className="text-[17px] font-semibold text-white">
              {guide.title}
            </h4>
            <p className="text-[15px] text-slate-300 leading-relaxed">{guide.summary}</p>
          </div>

          {/* Platform-Specific Tabs */}
          {platforms.length > 0 && activePlatform && (
            <div className="space-y-4">
              <div
                role="tablist"
                aria-label="Choose platform instructions"
                onKeyDown={handleTabKeyDown}
                className="flex flex-wrap gap-2"
              >
                {platforms.map((plat, idx) => {
                  const selected = idx === selectedPlatformIdx
                  return (
                    <button
                      key={plat.platform}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setSelectedPlatformIdx(idx)}
                      className={cn(
                        'rounded-lg border px-3.5 py-2 text-[14px] font-medium transition-colors cursor-pointer',
                        selected
                          ? 'border-blue-400 bg-blue-600/20 text-white'
                          : 'border-white/15 bg-[#121824] text-slate-300 hover:border-white/30 hover:text-white',
                      )}
                    >
                      {plat.label}
                    </button>
                  )
                })}
              </div>

              <div role="tabpanel" className="space-y-4">
                {/* Exact Menu Path */}
                <div className="rounded-xl border border-white/10 bg-[#121824] p-4 space-y-2">
                  <div className="flex items-center gap-1.5 text-[13px] font-semibold text-blue-300">
                    <Navigation className="h-4 w-4" aria-hidden="true" />
                    <span>Menu Path ({activePlatform.label})</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5 text-[13px] sm:text-[14px] font-medium text-white">
                    {activePlatform.menuPath.map((node, idx) => (
                      <span key={idx} className="inline-flex max-w-full items-center gap-1.5">
                        <span className="rounded-md bg-[#0b101b] px-2.5 py-1 border border-white/15 break-words max-w-full">
                          {node}
                        </span>
                        {idx < activePlatform.menuPath.length - 1 && (
                          <ChevronRight className="h-4 w-4 text-slate-500 shrink-0" aria-hidden="true" />
                        )}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Numbered Steps */}
                <ol className="space-y-3">
                  {activePlatform.steps.map((stepText, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-[15px] text-slate-200">
                      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-[13px] font-semibold text-white mt-0.5">
                        {idx + 1}
                      </span>
                      <span className="leading-relaxed">{stepText}</span>
                    </li>
                  ))}
                </ol>

                {/* Verify Change */}
                <div className="flex items-start gap-2.5 rounded-xl border border-emerald-400/25 bg-emerald-950/20 p-3.5 text-[14px] text-emerald-100">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" aria-hidden="true" />
                  <div>
                    <strong className="text-white">How to verify:</strong> {activePlatform.verifyChange}
                  </div>
                </div>

                {/* If Unavailable */}
                <div className="flex items-start gap-2.5 rounded-xl border border-amber-400/25 bg-amber-950/20 p-3.5 text-[14px] text-amber-100">
                  <AlertCircle className="h-4 w-4 shrink-0 text-amber-400 mt-0.5" aria-hidden="true" />
                  <div>
                    <strong className="text-white">If this option isn&apos;t visible:</strong>{' '}
                    {activePlatform.ifUnavailable}
                  </div>
                </div>

                {/* Official Doc Link */}
                <div className="flex flex-wrap items-center justify-between gap-2 text-[14px] text-slate-400 pt-1">
                  {getSafeHref(activePlatform.docUrl) ? (
                    <a
                      href={getSafeHref(activePlatform.docUrl)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium text-blue-400 hover:text-blue-300 hover:underline"
                    >
                      <span>{activePlatform.docLabel}</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : null}
                  <span>Verified: {activePlatform.lastVerified}</span>
                </div>
              </div>
            </div>
          )}

          {/* General Steps */}
          {guide.generalSteps && guide.generalSteps.length > 0 && (
            <div className="space-y-4">
              <ol className="space-y-3">
                {guide.generalSteps.map((stepText, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-[15px] text-slate-200">
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-[13px] font-semibold text-white mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed">{stepText}</span>
                  </li>
                ))}
              </ol>

              {guide.verifyChange && (
                <div className="flex items-start gap-2.5 rounded-xl border border-emerald-400/25 bg-emerald-950/20 p-3.5 text-[14px] text-emerald-100">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" aria-hidden="true" />
                  <div>
                    <strong className="text-white">How to verify:</strong> {guide.verifyChange}
                  </div>
                </div>
              )}

              {guide.ifUnavailable && (
                <div className="flex items-start gap-2.5 rounded-xl border border-amber-400/25 bg-amber-950/20 p-3.5 text-[14px] text-amber-100">
                  <AlertCircle className="h-4 w-4 shrink-0 text-amber-400 mt-0.5" aria-hidden="true" />
                  <div>
                    <strong className="text-white">Alternative if unavailable:</strong> {guide.ifUnavailable}
                  </div>
                </div>
              )}

              {guide.officialDocs && guide.officialDocs.length > 0 && (
                <div className="flex flex-wrap gap-4 pt-1">
                  {guide.officialDocs.map((doc) => {
                    const href = getSafeHref(doc.url)
                    if (!href) return null
                    return (
                      <a
                        key={doc.url + doc.label}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[14px] font-medium text-blue-400 hover:text-blue-300 hover:underline"
                      >
                        <span>{doc.label}</span>
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        <span className="text-slate-400 font-normal">({doc.lastVerified})</span>
                      </a>
                    )
                  })}
                </div>
              )}
            </div>
          )}

          {/* Synchronized Mark as Completed Footer */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
            <Button
              type="button"
              variant={isCompleted ? 'success' : 'default'}
              size="sm"
              onClick={onToggleCompleted}
              aria-pressed={isCompleted}
              className="w-full sm:w-auto justify-center h-10 px-4 gap-2 text-[14px] font-medium"
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>{isCompleted ? 'Completed — Click to undo' : 'Mark as completed'}</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
