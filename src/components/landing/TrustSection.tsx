import { ArrowRight, ExternalLink, Lock, ShieldCheck, WifiOff } from 'lucide-react'
import { Button } from '../ui/button'

interface TrustSectionProps {
  onOpenResources: () => void
  onOpenPrivacy: () => void
}

const KEY_RESOURCES = [
  {
    name: 'National Cyber Crime Portal',
    tag: 'Government of India',
    url: 'https://cybercrime.gov.in/',
    detail: 'Official portal for financial fraud, women/children cybercrime, and online offenses.',
  },
  {
    name: 'RBI Complaint Management System',
    tag: 'RBI Ombudsman',
    url: 'https://cms.rbi.org.in/',
    detail: 'Escalate unresolved bank or wallet fraud disputes after 30 days or rejection.',
  },
  {
    name: 'StopNCII.org',
    tag: 'International NGO (18+)',
    url: 'https://stopncii.org/',
    detail: 'Generates local image hashes on your device without uploading intimate photos.',
  },
  {
    name: 'Take It Down (NCMEC)',
    tag: 'International Non-Profit (<18)',
    url: 'https://takeitdown.ncmec.org/',
    detail: 'Hash-based removal support for images/videos taken when under 18.',
  },
]

export function TrustSection({ onOpenResources, onOpenPrivacy }: TrustSectionProps) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-8 sm:py-20">
      <div className="grid gap-8 lg:gap-10 lg:grid-cols-12">
        {/* Official Resources Snapshot */}
        <div className="lg:col-span-7 space-y-5">
          <div>
            <h2 className="text-2xl font-semibold text-white sm:text-3xl">
              Verified official portals &amp; safety services
            </h2>
            <p className="mt-2 text-[15px] sm:text-[16px] text-slate-300">
              Indian government portals and international non-profit safety services are clearly separated and verified.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {KEY_RESOURCES.map((res) => (
              <a
                key={res.url}
                href={res.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl border border-white/10 bg-[#121824] p-5 hover:border-white/25 hover:bg-[#172030] transition-colors"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="block text-[13px] font-medium text-blue-300 mb-1">
                      {res.tag}
                    </span>
                    <h3 className="text-[17px] font-semibold text-white group-hover:text-blue-300">
                      {res.name}
                    </h3>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-blue-300" aria-hidden="true" />
                </div>
                <p className="mt-2 text-[14px] text-slate-300 leading-relaxed">{res.detail}</p>
              </a>
            ))}
          </div>

          <Button type="button" variant="outline" onClick={onOpenResources} className="gap-2">
            <span>View Full Official Resources Directory</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>

        {/* Privacy & Offline Guarantees */}
        <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-[#121824] p-6 sm:p-7 space-y-5">
          <h2 className="text-[22px] font-semibold text-white">Privacy-first by architecture</h2>
          <ul className="space-y-4 text-[15px] text-slate-300">
            <li className="flex items-start gap-3">
              <Lock className="h-5 w-5 shrink-0 text-emerald-400 mt-0.5" aria-hidden="true" />
              <div>
                <strong className="text-white block">No accounts, no image uploads</strong>
                <span>
                  We never ask you to sign up, submit intimate photos, or send personal details to any server.
                </span>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <ShieldCheck className="h-5 w-5 shrink-0 text-blue-400 mt-0.5" aria-hidden="true" />
              <div>
                <strong className="text-white block">Zero tracking &amp; safe URLs</strong>
                <span>
                  Sensitive incident answers stay strictly in temporary memory and are never placed in the URL.
                </span>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <WifiOff className="h-5 w-5 shrink-0 text-amber-400 mt-0.5" aria-hidden="true" />
              <div>
                <strong className="text-white block">Offline-ready emergency guides</strong>
                <span>
                  Core guidance is cached locally so you can read safety steps even on unstable connections.
                </span>
              </div>
            </li>
          </ul>
          <button
            type="button"
            onClick={onOpenPrivacy}
            className="text-[15px] font-medium text-blue-400 hover:text-blue-300 hover:underline cursor-pointer"
          >
            Read full Privacy &amp; Verification Policy →
          </button>
        </div>
      </div>
    </section>
  )
}
