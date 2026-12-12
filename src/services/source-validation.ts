import { HELPLINES } from '../data/helplines'
import { SOURCES_REGISTRY } from '../data/sources'
import { isSafeExternalUrl } from '../lib/safe-url'
import type { HelplineRecord, SourceRecord } from '../types/incident'

export interface ValidatedSource extends SourceRecord {
  isUrlSafe: boolean
  isStale: boolean
}

const STALE_THRESHOLD_DAYS = 180

export function isSourceStale(lastVerified: string, referenceDate = new Date()): boolean {
  const parsed = Date.parse(lastVerified)
  if (Number.isNaN(parsed)) return true
  const diffDays = (referenceDate.getTime() - parsed) / (1000 * 60 * 60 * 24)
  return diffDays > STALE_THRESHOLD_DAYS
}

export function getValidatedSource(sourceId: string): ValidatedSource | null {
  const record = SOURCES_REGISTRY[sourceId]
  if (!record) return null
  return {
    ...record,
    isUrlSafe: isSafeExternalUrl(record.url),
    isStale: isSourceStale(record.lastVerified),
  }
}

export function getValidatedSources(sourceIds: string[]): ValidatedSource[] {
  const uniqueIds = Array.from(new Set(sourceIds))
  return uniqueIds
    .map(getValidatedSource)
    .filter((item): item is ValidatedSource => item !== null)
}

export function getAllValidatedSources(): ValidatedSource[] {
  return getValidatedSources(Object.keys(SOURCES_REGISTRY))
}

export function getHelplinesByIds(ids: string[]): HelplineRecord[] {
  return ids
    .map((id) => HELPLINES[id])
    .filter((item): item is HelplineRecord => Boolean(item))
}

export function getAllHelplines(): HelplineRecord[] {
  return Object.values(HELPLINES)
}
