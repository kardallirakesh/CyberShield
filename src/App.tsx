import { lazy, Suspense } from 'react'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { Button } from './components/ui/button'
import { useOnlineStatus } from './hooks/useOnlineStatus'
import { useRouter } from './hooks/useRouter'
import { Home } from './pages/Home'
import { IncidentPage } from './pages/IncidentPage'
import type { IncidentId } from './types/incident'

// Lazy-load secondary pages while keeping Home and IncidentPage immediate with zero loading screens
const ResourcesPage = lazy(() =>
  import('./pages/ResourcesPage').then((m) => ({ default: m.ResourcesPage })),
)
const PrivacyPage = lazy(() =>
  import('./pages/PrivacyPage').then((m) => ({ default: m.PrivacyPage })),
)

export function App() {
  const { route, navigate } = useRouter()
  const isOnline = useOnlineStatus()

  const currentPath =
    route.page === 'home'
      ? '/'
      : route.page === 'resources'
        ? '/resources'
        : route.page === 'privacy'
          ? '/privacy'
          : route.page === 'incident'
            ? `/incident/${route.incidentId}`
            : '/404'

  const handleSelectIncident = (id: IncidentId) => {
    navigate(`/incident/${id}`)
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#080e1b] text-slate-100">
      <Navbar currentPath={currentPath} onNavigate={navigate} isOnline={isOnline} />

      <div className="flex-1">
        {route.page === 'home' && (
          <Home onSelectIncident={handleSelectIncident} onNavigate={navigate} />
        )}

        {route.page === 'incident' && (
          <IncidentPage
            key={route.incidentId}
            incidentId={route.incidentId}
            onNavigate={navigate}
            isOnline={isOnline}
          />
        )}

        {route.page === 'resources' && (
          <Suspense fallback={<div className="mx-auto max-w-6xl px-4 py-12 text-sm text-slate-400">Opening directory…</div>}>
            <ResourcesPage onNavigate={navigate} isOnline={isOnline} />
          </Suspense>
        )}

        {route.page === 'privacy' && (
          <Suspense fallback={<div className="mx-auto max-w-4xl px-4 py-12 text-sm text-slate-400">Opening policy…</div>}>
            <PrivacyPage onNavigate={navigate} />
          </Suspense>
        )}

        {route.page === 'not-found' && (
          <main className="mx-auto max-w-3xl px-4 py-20 text-center space-y-4">
            <h1 className="text-2xl font-bold text-white">Page Not Found</h1>
            <p className="text-sm text-slate-300">
              Select an incident category from the homepage for immediate step-by-step help.
            </p>
            <Button type="button" onClick={() => navigate('/')}>
              Go to CYBERSHIELD Home
            </Button>
          </main>
        )}
      </div>

      <Footer onNavigate={navigate} />
    </div>
  )
}

export default App
