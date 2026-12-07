// Proxy a API-Football (api-sports.io) para resultados recientes y la
// tabla de posiciones de una liga. Requiere la variable de entorno
// API_FOOTBALL_KEY configurada en Netlify (Site configuration >
// Environment variables), con una API key del plan Pro de
// https://www.api-football.com/.
//
// Uso: /.netlify/functions/fixtures?league=39
//
// "league" se valida contra el allowlist de ligas del sitio: no se reenvia
// como texto libre a la API externa, para que no se pueda usar esta
// funcion como proxy abierto hacia cualquier endpoint de API-Football con
// nuestra key.

import { leagues } from '../../src/data/leagues.js'

const ALLOWED_LEAGUE_IDS = new Set(leagues.map((l) => l.id))
const API_BASE = 'https://v3.football.api-sports.io'

async function apiFootballFetch(path, apiKey) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'x-apisports-key': apiKey },
  })
  if (!res.ok) {
    throw new Error(`API-Football respondio ${res.status}`)
  }
  const body = await res.json()
  const upstreamErrors = Array.isArray(body.errors) ? body.errors : Object.values(body.errors ?? {})
  if (upstreamErrors.length > 0) {
    throw new Error(upstreamErrors.join(' / '))
  }
  return body
}

// La temporada "actual" no es siempre el mismo calculo: las ligas europeas
// cruzan dos anios calendario, mientras que Brasileirao y Libertadores van
// por anio calendario. En vez de adivinar con una formula, le preguntamos a
// la propia API cual temporada tiene marcada como "current" para esa liga.
async function getCurrentSeason(leagueId, apiKey) {
  const body = await apiFootballFetch(`/leagues?id=${leagueId}`, apiKey)
  const seasons = body.response?.[0]?.seasons ?? []
  const current = seasons.find((s) => s.current)
  if (!current) {
    throw new Error('No se encontro una temporada actual para esta liga.')
  }
  return current.year
}

export default async (request) => {
  const apiKey = process.env.API_FOOTBALL_KEY
  if (!apiKey) {
    return Response.json(
      { error: 'missing_api_key', message: 'Falta configurar API_FOOTBALL_KEY en Netlify.' },
      { status: 503 },
    )
  }

  const url = new URL(request.url)
  const rawLeagueId = url.searchParams.get('league')
  const leagueId = Number(rawLeagueId)
  if (!rawLeagueId || !ALLOWED_LEAGUE_IDS.has(leagueId)) {
    return Response.json(
      { error: 'invalid_league', message: 'Liga no soportada. Usa uno de los IDs de src/data/leagues.js.' },
      { status: 400 },
    )
  }

  try {
    const season = await getCurrentSeason(leagueId, apiKey)
    const query = new URLSearchParams({ league: String(leagueId), season: String(season) })

    const [recentFixtures, standings] = await Promise.all([
      apiFootballFetch(`/fixtures?${query}&last=5`, apiKey),
      apiFootballFetch(`/standings?${query}`, apiKey),
    ])

    return Response.json(
      {
        recent: recentFixtures.response ?? [],
        standings: standings.response?.[0]?.league?.standings?.[0] ?? [],
      },
      { headers: { 'Cache-Control': 'public, max-age=600, stale-while-revalidate=1800' } },
    )
  } catch (err) {
    return Response.json({ error: 'upstream_error', message: err.message }, { status: 502 })
  }
}
