// Proxy a API-Football (api-sports.io) para resultados recientes, proximos
// partidos y la tabla de posiciones de una liga. Requiere la variable de
// entorno API_FOOTBALL_KEY configurada en Netlify (Site configuration >
// Environment variables), con una API key gratuita de https://www.api-football.com/.
//
// Uso: /.netlify/functions/fixtures?league=39
//
// El plan gratuito de API-Football tiene un limite de 100 requests/dia:
// por eso esta funcion solo trae datos de UNA liga por llamada (la que el
// usuario eligio en el selector de la seccion "Partidos"), nunca de todas
// las ligas seguidas a la vez.
//
// "league" se valida contra el allowlist de ligas del sitio: no se reenvia
// como texto libre a la API externa, para que no se pueda usar esta
// funcion como proxy abierto hacia cualquier endpoint de API-Football con
// nuestra key.

import { leagues } from '../../src/data/leagues.js'

const ALLOWED_LEAGUE_IDS = new Set(leagues.map((l) => l.id))
const API_BASE = 'https://v3.football.api-sports.io'
const CURRENT_SEASON = new Date().getMonth() >= 6 ? new Date().getFullYear() : new Date().getFullYear() - 1

async function apiFootballFetch(path, apiKey) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'x-apisports-key': apiKey },
  })
  if (!res.ok) {
    throw new Error(`API-Football respondio ${res.status}`)
  }
  return res.json()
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
    const query = new URLSearchParams({ league: String(leagueId), season: String(CURRENT_SEASON) })
    const [recent, upcoming, standings] = await Promise.all([
      apiFootballFetch(`/fixtures?${query}&last=5`, apiKey),
      apiFootballFetch(`/fixtures?${query}&next=5`, apiKey),
      apiFootballFetch(`/standings?${query}`, apiKey),
    ])

    return Response.json(
      {
        recent: recent.response ?? [],
        upcoming: upcoming.response ?? [],
        standings: standings.response?.[0]?.league?.standings?.[0] ?? [],
      },
      { headers: { 'Cache-Control': 'public, max-age=600, stale-while-revalidate=1800' } },
    )
  } catch (err) {
    return Response.json({ error: 'upstream_error', message: err.message }, { status: 502 })
  }
}
