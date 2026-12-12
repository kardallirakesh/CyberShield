import { useCallback, useState } from 'react'

const STORAGE_KEY_PREFIX = 'cybershield_progress_'
const PERSIST_PREF_KEY = 'cybershield_persist_opt_in'

/**
 * Optional, opt-in local checklist progress.
 * Disabled by default so no localStorage traces are left unless the user explicitly enables it.
 * Never stores incident answers, personal data, or images.
 */
export function useChecklistPersistence(incidentId: string) {
  const [persistEnabled, setPersistEnabled] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(PERSIST_PREF_KEY) === 'true'
    } catch {
      return false
    }
  })

  const [completedIds, setCompletedIds] = useState<Record<string, boolean>>(() => {
    try {
      if (window.localStorage.getItem(PERSIST_PREF_KEY) !== 'true') return {}
      const raw = window.localStorage.getItem(`${STORAGE_KEY_PREFIX}${incidentId}`)
      if (!raw) return {}
      const parsed = JSON.parse(raw)
      return typeof parsed === 'object' && parsed !== null ? parsed : {}
    } catch {
      return {}
    }
  })

  const saveIfEnabled = useCallback(
    (next: Record<string, boolean>, shouldPersist: boolean) => {
      if (!shouldPersist) return
      try {
        window.localStorage.setItem(`${STORAGE_KEY_PREFIX}${incidentId}`, JSON.stringify(next))
      } catch {
        // Ignore storage quota / private mode failures
      }
    },
    [incidentId],
  )

  const toggleItem = useCallback(
    (itemId: string) => {
      setCompletedIds((prev) => {
        const next = { ...prev, [itemId]: !prev[itemId] }
        saveIfEnabled(next, persistEnabled)
        return next
      })
    },
    [persistEnabled, saveIfEnabled],
  )

  const togglePersistEnabled = useCallback(
    (enable: boolean) => {
      setPersistEnabled(enable)
      try {
        if (enable) {
          window.localStorage.setItem(PERSIST_PREF_KEY, 'true')
          window.localStorage.setItem(`${STORAGE_KEY_PREFIX}${incidentId}`, JSON.stringify(completedIds))
        } else {
          window.localStorage.removeItem(PERSIST_PREF_KEY)
          for (const key of Object.keys(window.localStorage)) {
            if (key.startsWith(STORAGE_KEY_PREFIX)) {
              window.localStorage.removeItem(key)
            }
          }
        }
      } catch {
        // Ignore storage access errors
      }
    },
    [completedIds, incidentId],
  )

  const clearProgress = useCallback(() => {
    setCompletedIds({})
    try {
      window.localStorage.removeItem(`${STORAGE_KEY_PREFIX}${incidentId}`)
    } catch {
      // Ignore
    }
  }, [incidentId])

  return {
    completedIds,
    toggleItem,
    persistEnabled,
    togglePersistEnabled,
    clearProgress,
  }
}
