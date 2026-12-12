import { useCallback, useEffect, useState } from 'react'

export type RouteMatch =
  | { page: 'home' }
  | { page: 'incident'; incidentId: string }
  | { page: 'resources' }
  | { page: 'privacy' }
  | { page: 'not-found' }

function parsePath(pathname: string): RouteMatch {
  const clean = pathname.replace(/\/+$/, '') || '/'
  if (clean === '/') return { page: 'home' }
  if (clean === '/resources') return { page: 'resources' }
  if (clean === '/privacy') return { page: 'privacy' }
  if (clean.startsWith('/incident/')) {
    const id = clean.slice('/incident/'.length).split('/')[0]
    if (id) return { page: 'incident', incidentId: id }
  }
  return { page: 'not-found' }
}

export function useRouter() {
  const [route, setRoute] = useState<RouteMatch>(() => parsePath(window.location.pathname))

  useEffect(() => {
    const onPopState = () => {
      setRoute(parsePath(window.location.pathname))
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const navigate = useCallback((to: string) => {
    // Strip any accidental query strings or hashes from internal navigation to avoid leaking sensitive params
    const targetPath = to.split('?')[0] || '/'
    if (targetPath !== window.location.pathname) {
      window.history.pushState(null, '', targetPath)
      setRoute(parsePath(targetPath))
    }
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  return { route, navigate }
}
