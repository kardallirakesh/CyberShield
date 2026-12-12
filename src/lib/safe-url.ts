/**
 * Validates that external links use safe protocols (https:, http:, tel:, mailto:)
 * and prevents javascript:, data:, or malformed URLs from rendering as clickable links.
 */
const ALLOWED_PROTOCOLS = new Set(['https:', 'http:', 'tel:', 'mailto:'])

export function isSafeExternalUrl(rawUrl: string): boolean {
  if (!rawUrl || typeof rawUrl !== 'string') return false
  const trimmed = rawUrl.trim()

  if (trimmed.startsWith('tel:') || trimmed.startsWith('mailto:')) {
    return /^((tel:\+?[0-9-]{3,20})|(mailto:[^\s@]+@[^\s@]+\.[^\s@]+))$/i.test(trimmed)
  }

  try {
    const parsed = new URL(trimmed)
    return ALLOWED_PROTOCOLS.has(parsed.protocol)
  } catch {
    return false
  }
}

export function getSafeHref(rawUrl: string): string | undefined {
  return isSafeExternalUrl(rawUrl) ? rawUrl.trim() : undefined
}

export function getDomainLabel(rawUrl: string): string {
  try {
    const parsed = new URL(rawUrl)
    return parsed.hostname.replace(/^www\./, '')
  } catch {
    return rawUrl
  }
}
