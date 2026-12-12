import { Hero } from '../components/landing/Hero'
import { HowItWorks } from '../components/landing/HowItWorks'
import { IncidentCards } from '../components/landing/IncidentCards'
import { TrustSection } from '../components/landing/TrustSection'
import type { IncidentId } from '../types/incident'

interface HomeProps {
  onSelectIncident: (id: IncidentId) => void
  onNavigate: (to: string) => void
}

export function Home({ onSelectIncident, onNavigate }: HomeProps) {
  return (
    <main>
      <Hero
        onSelectEmergencyFinancial={() => onSelectIncident('financial-fraud')}
        onOpenResources={() => onNavigate('/resources')}
      />
      <IncidentCards onSelectIncident={onSelectIncident} />
      <HowItWorks />
      <TrustSection
        onOpenResources={() => onNavigate('/resources')}
        onOpenPrivacy={() => onNavigate('/privacy')}
      />
    </main>
  )
}
