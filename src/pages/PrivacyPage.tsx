import { AlertTriangle, ArrowLeft, EyeOff, Lock, ShieldCheck, Trash2, WifiOff } from 'lucide-react'
import { useState } from 'react'
import { Button } from '../components/ui/button'

interface PrivacyPageProps {
  onNavigate: (to: string) => void
}

export function PrivacyPage({ onNavigate }: PrivacyPageProps) {
  const [cleared, setCleared] = useState(false)

  const handleClearAllLocalData = () => {
    try {
      for (const key of Object.keys(window.localStorage)) {
        if (key.startsWith('cybershield_')) {
          window.localStorage.removeItem(key)
        }
      }
      setCleared(true)
    } catch {
      setCleared(true)
    }
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-8 sm:py-14 space-y-8">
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
          Privacy, Safety Architecture &amp; Disclaimers
        </h1>
        <p className="text-[17px] text-slate-300 leading-relaxed">
          CYBERSHIELD is built as a local-first cyber incident guidance system so victims can get immediate help
          without exposing sensitive details.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-[#121824] p-6 space-y-2.5">
          <Lock className="h-5 w-5 text-emerald-400" aria-hidden="true" />
          <h2 className="text-[18px] font-semibold text-white">Zero Accounts &amp; Zero Uploads</h2>
          <p className="text-[15px] text-slate-300 leading-relaxed">
            There is no login, no server database, and no image/file upload feature. Never send or upload intimate
            images to untrusted sites.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#121824] p-6 space-y-2.5">
          <EyeOff className="h-5 w-5 text-blue-400" aria-hidden="true" />
          <h2 className="text-[18px] font-semibold text-white">No Tracking &amp; Clean URLs</h2>
          <p className="text-[15px] text-slate-300 leading-relaxed">
            CYBERSHIELD loads no third-party analytics or ad trackers. Your optional triage answers stay in temporary
            RAM only and are never written into URL query strings.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#121824] p-6 space-y-2.5">
          <ShieldCheck className="h-5 w-5 text-blue-400" aria-hidden="true" />
          <h2 className="text-[18px] font-semibold text-white">Optional Local Checklist Storage</h2>
          <p className="text-[15px] text-slate-300 leading-relaxed">
            Checkbox progress saving is OFF by default. Even when enabled, only step IDs (never notes or personal info)
            are stored in your browser&apos;s localStorage.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#121824] p-6 space-y-2.5">
          <WifiOff className="h-5 w-5 text-amber-400" aria-hidden="true" />
          <h2 className="text-[18px] font-semibold text-white">Offline Guidance vs. Live Portals</h2>
          <p className="text-[15px] text-slate-300 leading-relaxed">
            After your first visit, core action plans and helpline numbers are cached offline via Service Worker.
            Submitting complaints on external portals (e.g., cybercrime.gov.in, cms.rbi.org.in) still requires internet.
          </p>
        </div>
      </div>

      {/* Quick Exit Warning */}
      <div className="rounded-2xl border border-amber-400/35 bg-amber-950/25 p-6 space-y-2.5">
        <div className="flex items-center gap-2 text-amber-200 font-semibold text-[18px]">
          <AlertTriangle className="h-5 w-5 text-amber-400" aria-hidden="true" />
          <h2>Quick Exit Limitation (Browser History)</h2>
        </div>
        <p className="text-[15px] text-amber-100/90 leading-relaxed">
          Clicking the <strong>Quick Exit</strong> button immediately replaces the current page with Google so someone
          walking past your screen cannot see CYBERSHIELD. However, <strong>it does not erase your browser history</strong>.
          If someone inspects your device or browser history, browse in Incognito/Private mode or manually clear your
          browser history.
        </p>
      </div>

      {/* Clear Local Storage */}
      <div className="rounded-2xl border border-white/10 bg-[#121824] p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-[18px] font-semibold text-white">Clear Local Checklist Data</h2>
          <p className="text-[14px] text-slate-400 mt-1">
            Removes any saved checkbox progress and resets local opt-in preference on this browser.
          </p>
        </div>
        <Button type="button" variant="outline" onClick={handleClearAllLocalData} className="w-full sm:w-auto justify-center">
          <Trash2 className="h-4 w-4" aria-hidden="true" />
          <span>{cleared ? 'Local Data Cleared' : 'Clear Saved Progress'}</span>
        </Button>
      </div>

      {/* Accuracy Disclaimer */}
      <div className="rounded-2xl border border-white/10 bg-[#121824] p-6 text-[15px] text-slate-300 space-y-2 leading-relaxed">
        <h2 className="text-[18px] font-semibold text-white">Accuracy &amp; Scope Disclaimer</h2>
        <p>
          CYBERSHIELD provides structured action plans based on verified Indian government portals, RBI Ombudsman rules,
          and official platform documentation. It does not provide legal representation, file complaints on your behalf,
          or guarantee content takedowns, arrests, response times, or recovery of lost funds.
        </p>
      </div>
    </main>
  )
}
