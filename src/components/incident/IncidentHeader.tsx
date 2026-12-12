import {
  AlertOctagon,
  ArrowLeft,
  CheckCircle2,
  Download,
  Printer,
  RotateCcw,
  Save,
  WifiOff,
} from 'lucide-react'
import { Badge } from '../ui/badge'
import { Button } from '../ui/button'
import type { IncidentGuide } from '../../types/incident'

interface IncidentHeaderProps {
  guide: IncidentGuide
  completedCount: number
  totalCheckableCount: number
  persistEnabled: boolean
  onTogglePersist: (enabled: boolean) => void
  onClearProgress: () => void
  onDownloadText: () => void
  onPrint: () => void
  onBackHome: () => void
  isOnline: boolean
}

export function IncidentHeader({
  guide,
  completedCount,
  totalCheckableCount,
  persistEnabled,
  onTogglePersist,
  onClearProgress,
  onDownloadText,
  onPrint,
  onBackHome,
  isOnline,
}: IncidentHeaderProps) {
  const pct = totalCheckableCount > 0 ? Math.round((completedCount / totalCheckableCount) * 100) : 0

  return (
    <div className="space-y-5">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 no-print">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 text-[15px] font-medium text-slate-300 hover:text-white cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>All Incident Categories</span>
        </button>

        <div className="flex w-full sm:w-auto flex-wrap items-center gap-2.5">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onDownloadText}
            className="flex-1 sm:flex-none justify-center"
            title="Download a plain-text copy of this action plan"
          >
            <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Download (.txt)</span>
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onPrint}
            className="flex-1 sm:flex-none justify-center"
            title="Print or Save as PDF"
          >
            <Printer className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Print / PDF</span>
          </Button>
        </div>
      </div>

      {/* Offline Clarity Notice */}
      {!isOnline && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-xl border border-amber-400/35 bg-amber-950/30 p-4 text-[14px] text-amber-100"
        >
          <WifiOff className="h-5 w-5 shrink-0 text-amber-400 mt-0.5" aria-hidden="true" />
          <div>
            <strong className="text-white">Offline Mode Active:</strong> You are viewing locally cached safety
            instructions and phone helplines. External websites (such as cybercrime.gov.in, StopNCII, or bank portals)
            require an active internet connection, while telephone helplines (1930, 112, 181, 1098) work via cellular
            voice call.
          </div>
        </div>
      )}

      {/* Incident Title & Progress */}
      <div className="rounded-2xl border border-white/10 bg-[#121824] p-4 sm:p-8 print-card">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-2.5 min-w-0">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant={guide.severity === 'critical' ? 'urgent' : 'warning'}>
                {guide.severity === 'critical' ? 'Urgent Response' : 'Time-Sensitive'}
              </Badge>
              <span className="text-[13px] text-slate-400">
                Last reviewed: {guide.lastReviewed}
              </span>
            </div>
            <h1 className="text-2xl font-semibold text-white sm:text-4xl leading-tight print-text-dark">
              {guide.title}
            </h1>
            <p className="text-[15px] sm:text-[16px] text-slate-300 max-w-2xl leading-relaxed print-text-dark">
              {guide.cardDescription}
            </p>
          </div>

          {/* Progress summary */}
          <div className="w-full sm:w-auto shrink-0 rounded-xl border border-white/10 bg-[#0b101b] px-4 py-3.5 sm:min-w-[230px] no-print">
            <div className="flex items-center justify-between text-[13px] text-slate-300 mb-2">
              <span className="font-medium flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                Checklist Progress
              </span>
              <span className="font-semibold text-white">
                {completedCount}/{totalCheckableCount} ({pct}%)
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full bg-emerald-500 transition-all"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Urgent Safety Banner */}
        <div className="mt-6 rounded-xl border border-red-400/35 bg-red-950/30 p-4 sm:p-5">
          <div className="flex items-start gap-3">
            <AlertOctagon className="h-5 w-5 shrink-0 text-red-400 mt-0.5" aria-hidden="true" />
            <div className="space-y-1">
              <p className="text-[16px] font-semibold text-red-100">{guide.urgentBanner.headline}</p>
              <p className="text-[15px] text-red-200/90 leading-relaxed">
                {guide.urgentBanner.subtext}
              </p>
            </div>
          </div>
        </div>

        {/* Optional Local Checklist Persistence Bar */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-[14px] text-slate-300 no-print">
          <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={persistEnabled}
              onChange={(e) => onTogglePersist(e.target.checked)}
              className="h-4 w-4 rounded border-slate-500 bg-[#0b101b] accent-blue-500 cursor-pointer"
            />
            <span className="inline-flex items-center gap-1.5">
              <Save className="h-4 w-4 text-slate-400" aria-hidden="true" />
              <span>Save checkbox progress on this device only (off by default)</span>
            </span>
          </label>

          {completedCount > 0 && (
            <button
              type="button"
              onClick={onClearProgress}
              className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Reset checkboxes</span>
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
