const STORAGE_KEY = 'verdict_demo_vid'

export function getVisitorId(): string {
  const existing = window.localStorage.getItem(STORAGE_KEY)
  if (existing) {
    return existing
  }
  const generated =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : `vid-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
  window.localStorage.setItem(STORAGE_KEY, generated)
  return generated
}
