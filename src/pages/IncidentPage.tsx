import { useMemo, useState } from 'react'
import { ActionPlan } from '../components/incident/ActionPlan'
import { IncidentHeader } from '../components/incident/IncidentHeader'
import { TriageQuestions } from '../components/incident/TriageQuestions'
import { Button } from '../components/ui/button'
import { getIncidentById } from '../data/incidents'
import { useChecklistPersistence } from '../hooks/useChecklistPersistence'
import { downloadActionPlanText } from '../lib/download-plan'
import { resolveIncidentPlan, type TriageAnswers } from '../services/incident-engine'
import { getHelplinesByIds } from '../services/source-validation'

interface IncidentPageProps {
  incidentId: string
  onNavigate: (to: string) => void
  isOnline: boolean
}

export function IncidentPage({ incidentId, onNavigate, isOnline }: IncidentPageProps) {
  const guide = getIncidentById(incidentId)
  const [answers, setAnswers] = useState<TriageAnswers>({})

  const {
    completedIds,
    toggleItem,
    persistEnabled,
    togglePersistEnabled,
    clearProgress,
  } = useChecklistPersistence(incidentId)

  const plan = useMemo(() => {
    if (!guide) return null
    return resolveIncidentPlan(guide, answers)
  }, [guide, answers])

  const helplines = useMemo(() => {
    if (!guide) return []
    return getHelplinesByIds(guide.relevantHelplineIds)
  }, [guide])

  if (!guide || !plan) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-16 text-center space-y-4">
        <h1 className="text-2xl font-bold text-white">Incident Guide Not Found</h1>
        <p className="text-sm text-slate-300">
          Please choose one of the six verified incident response categories on the homepage.
        </p>
        <Button type="button" onClick={() => onNavigate('/')}>
          Return to Homepage
        </Button>
      </main>
    )
  }

  const checkableIds = [
    ...plan.doNow.map((s) => s.id),
    ...plan.evidenceChecklist.map((e) => e.id),
    ...plan.secureYourself.map((s) => s.id),
  ]
  const completedCount = checkableIds.filter((id) => completedIds[id]).length

  const handleSelectAnswer = (questionId: string, value: string) => {
    setAnswers((prev) => {
      const next = { ...prev }
      if (!value) {
        delete next[questionId]
      } else {
        next[questionId] = value
      }
      return next
    })
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10 space-y-6">
      <IncidentHeader
        guide={guide}
        completedCount={completedCount}
        totalCheckableCount={checkableIds.length}
        persistEnabled={persistEnabled}
        onTogglePersist={togglePersistEnabled}
        onClearProgress={clearProgress}
        onDownloadText={() => downloadActionPlanText(guide, plan, helplines)}
        onPrint={() => window.print()}
        onBackHome={() => onNavigate('/')}
        isOnline={isOnline}
      />

      <TriageQuestions
        questions={guide.triageQuestions}
        answers={answers}
        advisories={plan.advisories}
        onSelectAnswer={handleSelectAnswer}
        onResetAnswers={() => setAnswers({})}
      />

      <ActionPlan
        guide={guide}
        plan={plan}
        helplines={helplines}
        completedIds={completedIds}
        onToggleItem={toggleItem}
        isOnline={isOnline}
      />
    </main>
  )
}
