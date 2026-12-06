const STORAGE_KEY = 'fcpodcast-cookie-consent'

export function getConsent() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw).choice : null
  } catch {
    return null
  }
}

export function setConsent(choice) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ choice, savedAt: Date.now() }))
}

// Para usar mas adelante, cuando se sume Google Analytics u otra herramienta
// de tracking: cargar el script solo si esto devuelve true.
export function hasAnalyticsConsent() {
  return getConsent() === 'accepted'
}
