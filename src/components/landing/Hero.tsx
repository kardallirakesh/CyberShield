import { ArrowDown, ExternalLink, PhoneCall } from 'lucide-react'
import { Button } from '../ui/button'

interface HeroProps {
  onSelectEmergencyFinancial: () => void
  onOpenResources: () => void
}

export function Hero({ onSelectEmergencyFinancial, onOpenResources }: HeroProps) {
  const scrollToIncidents = () => {
    const el = document.getElementById('incidents')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="border-b border-white/10 bg-[#0b101b]">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-8 sm:py-16 lg:py-20">
        <div className="grid gap-8 lg:gap-12 lg:grid-cols-12 lg:items-center">
          {/* Primary Hero Copy */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            <p className="text-[13px] sm:text-[14px] font-medium text-blue-300">
              India-First Cyber Incident Response • No Login Required
            </p>

            <h1 className="text-[30px] font-semibold text-white sm:text-5xl lg:text-[52px] leading-[1.12]">
              Something happened online? Here&apos;s what to do next.
            </h1>

            <p className="max-w-2xl text-[16px] text-slate-300 sm:text-[19px] leading-[1.55]">
              Get clear, verified steps to protect yourself, preserve evidence and report cyber incidents.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
              <Button type="button" size="lg" onClick={scrollToIncidents} className="w-full sm:w-auto h-12 px-7 text-[15px] font-semibold">
                <span>GET IMMEDIATE HELP</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button type="button" variant="outline" size="lg" onClick={onOpenResources} className="w-full sm:w-auto h-12 px-6 text-[15px]">
                <span>Official Resources &amp; Helplines</span>
              </Button>
            </div>

            <p className="text-[14px] text-slate-400">
              Instant local action plans. Zero tracking. Never asks you to upload personal photos.
            </p>
          </div>

          {/* Emergency Assistance Panel */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/15 bg-[#121824] p-4 sm:p-6 space-y-4">
              <div className="border-b border-white/10 pb-3">
                <h2 className="text-[15px] font-semibold text-white">
                  Immediate Emergency Assistance (India)
                </h2>
              </div>

              <div className="space-y-3">
                <div className="rounded-xl border border-white/10 bg-[#0b101b] p-3.5 sm:p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <p className="text-[15px] sm:text-[16px] font-semibold text-white">Lost money via UPI or Bank?</p>
                      <p className="text-[13px] sm:text-[14px] text-slate-400 mt-0.5">
                        Call 1930 promptly to initiate fund-freeze coordination (24x7)
                      </p>
                    </div>
                    <a
                      href="tel:1930"
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-red-600 px-3.5 py-2 text-[15px] font-semibold text-white hover:bg-red-500 transition-colors"
                    >
                      <PhoneCall className="h-4 w-4" aria-hidden="true" />
                      <span>1930</span>
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={onSelectEmergencyFinancial}
                    className="mt-3 text-[14px] font-medium text-blue-400 hover:text-blue-300 hover:underline cursor-pointer text-left"
                  >
                    Open Financial Fraud Action Plan →
                  </button>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#0b101b] p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <p className="text-[15px] sm:text-[16px] font-semibold text-white">Immediate physical danger?</p>
                    <p className="text-[13px] sm:text-[14px] text-slate-400 mt-0.5">
                      National Emergency Police / ERSS (24x7)
                    </p>
                  </div>
                  <a
                    href="tel:112"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-red-400/35 bg-red-500/15 px-3.5 py-2 text-[15px] font-semibold text-red-100 hover:bg-red-500/25 transition-colors"
                  >
                    <PhoneCall className="h-4 w-4" aria-hidden="true" />
                    <span>112</span>
                  </a>
                </div>

                <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-3">
                  <a
                    href="tel:181"
                    className="rounded-xl border border-white/10 bg-[#0b101b] p-3.5 hover:border-white/20 transition-colors"
                  >
                    <span className="block text-[13px] text-slate-400">Women Helpline</span>
                    <span className="mt-1 inline-flex items-center gap-1.5 text-[16px] font-semibold text-white">
                      <PhoneCall className="h-4 w-4 text-blue-400" aria-hidden="true" /> 181
                    </span>
                  </a>
                  <a
                    href="tel:1098"
                    className="rounded-xl border border-white/10 bg-[#0b101b] p-3.5 hover:border-white/20 transition-colors"
                  >
                    <span className="block text-[13px] text-slate-400">Child Helpline (&lt;18)</span>
                    <span className="mt-1 inline-flex items-center gap-1.5 text-[16px] font-semibold text-white">
                      <PhoneCall className="h-4 w-4 text-blue-400" aria-hidden="true" /> 1098
                    </span>
                  </a>
                </div>

                <a
                  href="https://cybercrime.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-white/15 bg-[#161f30] px-4 py-3 text-[14px] font-medium text-blue-200 hover:bg-[#1e293e] transition-colors"
                >
                  <span>National Cyber Crime Portal (cybercrime.gov.in)</span>
                  <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
