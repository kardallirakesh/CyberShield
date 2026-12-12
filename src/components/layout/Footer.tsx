import { Lock, PhoneCall, ShieldCheck } from 'lucide-react'
import { LAST_REGISTRY_AUDIT } from '../../data/sources'

interface FooterProps {
  onNavigate: (to: string) => void
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-white/10 bg-[#070b12] text-slate-300 no-print">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-8 sm:py-12">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand & Privacy */}
          <div className="space-y-3.5">
            <div className="flex items-center gap-2 text-base font-semibold text-white">
              <ShieldCheck className="h-5 w-5 text-blue-400" aria-hidden="true" />
              <span>CYBERSHIELD</span>
            </div>
            <p className="text-[15px] text-slate-300 leading-relaxed">
              India-first cyber incident response platform. Built to deliver immediate, structured steps without
              accounts, tracking, or data collection.
            </p>
            <p className="flex items-start gap-2 text-[14px] text-slate-400 leading-relaxed">
              <Lock className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" aria-hidden="true" />
              <span>
                No registration, no uploaded images, no analytics. Quick Exit navigates away immediately but does not
                erase browser history.
              </span>
            </p>
          </div>

          {/* Verified Helplines */}
          <div className="space-y-3.5">
            <h2 className="text-sm font-semibold text-slate-100">
              Verified India Helplines
            </h2>
            <ul className="space-y-2.5 text-[15px] text-slate-300">
              <li className="flex items-center gap-2.5">
                <PhoneCall className="h-4 w-4 text-red-400 shrink-0" aria-hidden="true" />
                <span>
                  <strong className="text-white">1930</strong> — Financial Cyber Fraud (24x7)
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <PhoneCall className="h-4 w-4 text-red-400 shrink-0" aria-hidden="true" />
                <span>
                  <strong className="text-white">112</strong> — Emergency Police / Danger (24x7)
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <PhoneCall className="h-4 w-4 text-blue-400 shrink-0" aria-hidden="true" />
                <span>
                  <strong className="text-white">181</strong> — Women Helpline (24x7)
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <PhoneCall className="h-4 w-4 text-blue-400 shrink-0" aria-hidden="true" />
                <span>
                  <strong className="text-white">1098</strong> — Child Helpline (24x7)
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <PhoneCall className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />
                <span>
                  <strong className="text-white">14416</strong> — Tele-MANAS Mental Health (24x7)
                </span>
              </li>
            </ul>
          </div>

          {/* Navigation & Verification */}
          <div className="space-y-3.5">
            <h2 className="text-sm font-semibold text-slate-100">
              Directory &amp; Standards
            </h2>
            <ul className="space-y-2.5 text-[15px]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/resources')}
                  className="text-blue-400 hover:text-blue-300 hover:underline cursor-pointer text-left"
                >
                  Official Portals &amp; Platform Links Directory
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/privacy')}
                  className="text-blue-400 hover:text-blue-300 hover:underline cursor-pointer text-left"
                >
                  Privacy, Offline Mode &amp; Disclaimer
                </button>
              </li>
            </ul>
            <p className="text-[14px] text-slate-400 leading-relaxed pt-1">
              Source links and helplines last audited: <strong className="text-slate-200">{LAST_REGISTRY_AUDIT}</strong>.
              CYBERSHIELD provides structured guidance and links to official authorities; it does not replace police,
              banks, or legal counsel.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
