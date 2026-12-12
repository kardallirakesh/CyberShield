import { useState } from 'react'
import { ArrowRightCircle, KeyRound, Lock, ShieldCheck, Smartphone } from 'lucide-react'
import { getHowToGuide } from '../../data/how-to-guides'
import { cn } from '../../lib/utils'
import { Badge } from '../ui/badge'
import { Checkbox } from '../ui/checkbox'
import { HowToPanel, HowToTriggerButton } from './HowToPanel'
import type { RecoveryStep, SecureStep } from '../../types/incident'

interface RecoverySectionProps {
  secureSteps: SecureStep[]
  nextSteps: RecoveryStep[]
  completedIds: Record<string, boolean>
  onToggle: (id: string) => void
}

const DOMAIN_LABELS: Record<SecureStep['domain'], string> = {
  account: 'Account Security',
  password: 'Password Hygiene',
  '2fa': 'Two-Factor Auth',
  privacy: 'Privacy Controls',
  financial: 'Financial Safety',
  device: 'Device Security',
  physical: 'Personal Safety',
}

const PHASE_LABELS: Record<RecoveryStep['phase'], string> = {
  'immediate-followup': 'Immediate Follow-Up',
  'complaint-tracking': 'Reference Tracking',
  escalation: 'Escalation',
  'long-term-protection': 'Ongoing Protection',
}

export function RecoverySection({
  secureSteps,
  nextSteps,
  completedIds,
  onToggle,
}: RecoverySectionProps) {
  const [openHowTo, setOpenHowTo] = useState<Record<string, boolean>>({})
  const secureDone = secureSteps.filter((s) => completedIds[s.id]).length

  const toggleHowTo = (id: string) => {
    setOpenHowTo((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <div className="space-y-10">
      {/* SECTION 05 — SECURE YOURSELF */}
      <section id="section-05" className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[13px] font-semibold text-emerald-400 block">
              Section 05 — Secure Yourself
            </span>
            <h2 className="text-2xl font-semibold text-white sm:text-3xl print-text-dark">
              Prevent Repeat Harm &amp; Lock Down Accounts
            </h2>
          </div>
          <Badge variant={secureDone === secureSteps.length && secureSteps.length > 0 ? 'success' : 'neutral'}>
            {secureDone}/{secureSteps.length} secured
          </Badge>
        </div>

        <div className="grid items-start gap-4 sm:grid-cols-2">
          {secureSteps.map((step) => {
            const isDone = Boolean(completedIds[step.id])
            const howToGuide = getHowToGuide(step.howToId)
            const isHowToOpen = Boolean(openHowTo[step.id])
            const panelId = `howto-secure-${step.id}`
            const Icon =
              step.domain === '2fa' || step.domain === 'password'
                ? KeyRound
                : step.domain === 'device'
                  ? Smartphone
                  : step.domain === 'privacy'
                    ? Lock
                    : ShieldCheck

            return (
              <div
                key={step.id}
                className={cn(
                  'rounded-2xl border p-4 sm:p-6 transition-colors print-card',
                  isHowToOpen && 'sm:col-span-2',
                  isDone
                    ? 'border-emerald-500/35 bg-emerald-950/15'
                    : 'border-white/10 bg-[#121824]',
                )}
              >
                <div className="flex items-start gap-3 sm:gap-3.5">
                  <div className="pt-0.5 no-print">
                    <Checkbox
                      checked={isDone}
                      onCheckedChange={() => onToggle(step.id)}
                      aria-label={`Mark security step completed: ${step.title}`}
                    />
                  </div>
                  <div className="flex-1 min-w-0 space-y-2.5">
                    <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-2.5">
                      <div className="flex items-center gap-2">
                        <Icon className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />
                        <span className="text-[13px] font-medium text-slate-400">
                          {DOMAIN_LABELS[step.domain]}
                        </span>
                      </div>

                      {howToGuide && (
                        <HowToTriggerButton
                          isOpen={isHowToOpen}
                          onToggleOpen={() => toggleHowTo(step.id)}
                          controlsId={panelId}
                        />
                      )}
                    </div>

                    <h3
                      className={cn(
                        'text-[18px] font-semibold leading-snug print-text-dark',
                        isDone ? 'text-emerald-200 line-through decoration-emerald-500/60' : 'text-white',
                      )}
                    >
                      {step.title}
                    </h3>
                    <p className="text-[15px] text-slate-300 leading-relaxed print-text-dark">
                      {step.instruction}
                    </p>

                    {howToGuide && (
                      <HowToPanel
                        id={panelId}
                        guide={howToGuide}
                        isOpen={isHowToOpen}
                        isCompleted={isDone}
                        onToggleCompleted={() => onToggle(step.id)}
                      />
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* SECTION 06 — NEXT STEPS */}
      <section id="section-06" className="space-y-5">
        <div>
          <span className="text-[13px] font-semibold text-blue-400 block">
            Section 06 — Next Steps
          </span>
          <h2 className="text-2xl font-semibold text-white sm:text-3xl print-text-dark">
            Recovery, Tracking &amp; Follow-Up
          </h2>
        </div>

        <ol className="space-y-3.5">
          {nextSteps.map((step, idx) => (
            <li
              key={step.id}
              className="rounded-2xl border border-white/10 bg-[#121824] p-5 sm:p-6 print-card"
            >
              <div className="flex items-start gap-4">
                <span className="inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-white/10 text-[13px] font-semibold text-white mt-0.5">
                  {idx + 1}
                </span>
                <div className="space-y-2 flex-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="text-[13px] font-medium text-blue-300">
                      {PHASE_LABELS[step.phase]}
                    </span>
                  </div>
                  <h3 className="text-[18px] font-semibold text-white print-text-dark">
                    {step.title}
                  </h3>
                  <p className="text-[15px] sm:text-[16px] text-slate-300 leading-relaxed print-text-dark">
                    {step.instruction}
                  </p>
                  {step.referenceTip && (
                    <p className="flex items-start gap-2 text-[14px] text-blue-300 pt-1">
                      <ArrowRightCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{step.referenceTip}</span>
                    </p>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  )
}
