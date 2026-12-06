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
  const leagueId = url.searchParams.get('league')
  if (!leagueId) {
    return Response.json({ error: 'missing_league', message: 'Falta el parametro ?league=' }, { status: 400 })
  }

  try {
    const [recent, upcoming, standings] = await Promise.all([
      apiFootballFetch(`/fixtures?league=${leagueId}&season=${CURRENT_SEASON}&last=5`, apiKey),
      apiFootballFetch(`/fixtures?league=${leagueId}&season=${CURRENT_SEASON}&next=5`, apiKey),
      apiFootballFetch(`/standings?league=${leagueId}&season=${CURRENT_SEASON}`, apiKey),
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
