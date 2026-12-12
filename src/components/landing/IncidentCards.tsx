import {
  ArrowRight,
  CreditCard,
  EyeOff,
  ImageOff,
  KeyRound,
  MessageSquareWarning,
  ShieldAlert,
} from 'lucide-react'
import { INCIDENT_GUIDES } from '../../data/incidents'
import { cn } from '../../lib/utils'
import type { IncidentId } from '../../types/incident'

interface IncidentCardsProps {
  onSelectIncident: (id: IncidentId) => void
}

const INCIDENT_ICON_MAP: Record<IncidentId, typeof ImageOff> = {
  'intimate-image-abuse': ImageOff,
  cyberbullying: MessageSquareWarning,
  sextortion: ShieldAlert,
  'account-hacking': KeyRound,
  'online-stalking': EyeOff,
  'financial-fraud': CreditCard,
}

export function IncidentCards({ onSelectIncident }: IncidentCardsProps) {
  return (
    <section id="incidents" className="mx-auto max-w-6xl px-4 py-12 sm:px-8 sm:py-20">
      <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-white sm:text-4xl">
            Select what happened
          </h2>
          <p className="mt-2 text-[16px] sm:text-[17px] text-slate-300">
            Choose the category closest to your situation to open an immediate step-by-step action plan.
          </p>
        </div>
        <span className="text-[14px] text-slate-400">
          6 incident guides • Immediate access
        </span>
      </div>

      <div className="grid gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {INCIDENT_GUIDES.map((guide) => {
          const Icon = INCIDENT_ICON_MAP[guide.id]
          const isCritical = guide.severity === 'critical'

          return (
            <button
              key={guide.id}
              type="button"
              onClick={() => onSelectIncident(guide.id)}
              className={cn(
                'group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#121824] p-6 text-left transition-colors cursor-pointer',
                'hover:bg-[#172030] hover:border-white/25 focus-visible:outline-2 focus-visible:outline-blue-400',
              )}
            >
              <div>
                <div className="mb-5 flex items-center justify-between gap-2">
                  <span
                    className={cn(
                      'flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#0b101b]',
                      isCritical ? 'text-red-400' : 'text-blue-400',
                    )}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span
                    className={cn(
                      'text-[13px] font-medium',
                      isCritical ? 'text-red-300' : 'text-slate-400',
                    )}
                  >
                    {isCritical ? 'Urgent Response' : 'Time-Sensitive'}
                  </span>
                </div>

                <h3 className="text-[20px] font-semibold leading-snug text-white group-hover:text-blue-300 transition-colors">
                  {guide.title}
                </h3>
                <p className="mt-2.5 text-[15px] text-slate-300 leading-relaxed">
                  {guide.cardDescription}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-[15px] font-medium text-blue-400 group-hover:text-blue-300">
                <span>Open Action Plan</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </div>
            </button>
          )
        })}
      </div>
    </section>
  )
}
