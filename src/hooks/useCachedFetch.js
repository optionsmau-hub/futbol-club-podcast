import { useEffect, useState } from 'react'

const CACHE_TTL_MS = 10 * 60 * 1000 // 10 minutos

// Cachea la respuesta en localStorage para no pegarle a la funcion de
// Netlify (y a la cuota gratuita de la API) en cada visita o cambio de tab.
export function useCachedFetch(url, { enabled = true } = {}) {
  const [state, setState] = useState({ data: null, loading: true, error: null })

  useEffect(() => {
    if (!enabled || !url) return

    let cancelled = false
    const cacheKey = `fcpodcast:${url}`

    async function load() {
      setState((s) => ({ ...s, loading: true, error: null }))

      const cached = localStorage.getItem(cacheKey)
      if (cached) {
        try {
          const { data, savedAt } = JSON.parse(cached)
          if (Date.now() - savedAt < CACHE_TTL_MS) {
            if (!cancelled) setState({ data, loading: false, error: null })
            return
          }
        } catch {
          // cache corrupto, seguimos con el fetch normal
        }
      }

      try {
        const res = await fetch(url)
        const body = await res.json()
        if (!res.ok) throw new Error(body.message || `Error ${res.status}`)
        localStorage.setItem(cacheKey, JSON.stringify({ data: body, savedAt: Date.now() }))
        if (!cancelled) setState({ data: body, loading: false, error: null })
      } catch (err) {
        if (!cancelled) setState({ data: null, loading: false, error: err.message })
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [url, enabled])

  return state
}
