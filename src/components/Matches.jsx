import { useState } from 'react'
import { leagues } from '../data/leagues'
import { useCachedFetch } from '../hooks/useCachedFetch'

function MatchRow({ fixture }) {
  const home = fixture.teams?.home
  const away = fixture.teams?.away
  const goals = fixture.goals
  const played = fixture.fixture?.status?.short === 'FT'
  const date = fixture.fixture?.date
    ? new Date(fixture.fixture.date).toLocaleDateString('es-AR', { day: '2-digit', month: 'short' })
    : ''

  return (
    <li className="flex items-center justify-between gap-3 border-b border-ink/10 py-3 text-sm last:border-0">
      <span className="flex flex-1 items-center justify-end gap-2 truncate text-right">
        {home?.name}
        <img src={home?.logo} alt="" className="h-5 w-5" />
      </span>
      <span className="shrink-0 rounded-full bg-ink/5 px-3 py-1 font-display text-xs text-maroon">
        {played ? `${goals?.home ?? '-'} - ${goals?.away ?? '-'}` : date}
      </span>
      <span className="flex flex-1 items-center gap-2 truncate">
        <img src={away?.logo} alt="" className="h-5 w-5" />
        {away?.name}
      </span>
    </li>
  )
}

function Standings({ rows }) {
  if (!rows?.length) return null
  return (
    <table className="w-full text-left text-sm">
      <thead>
        <tr className="text-ink/50">
          <th className="py-2 pr-2">#</th>
          <th className="py-2">Equipo</th>
          <th className="py-2 text-center">PJ</th>
          <th className="py-2 text-center">Pts</th>
        </tr>
      </thead>
      <tbody>
        {rows.slice(0, 8).map((row) => (
          <tr key={row.team.id} className="border-t border-ink/10">
            <td className="py-2 pr-2 font-semibold">{row.rank}</td>
            <td className="flex items-center gap-2 py-2 truncate">
              <img src={row.team.logo} alt="" className="h-5 w-5" />
              {row.team.name}
            </td>
            <td className="py-2 text-center">{row.all?.played}</td>
            <td className="py-2 text-center font-semibold">{row.points}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default function Matches() {
  const [activeLeague, setActiveLeague] = useState(leagues[0])
  const { data, loading, error } = useCachedFetch(
    `/.netlify/functions/fixtures?league=${activeLeague.id}`,
  )

  return (
    <section id="partidos" className="bg-mustard/15 px-6 py-20">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="font-display text-3xl text-maroon sm:text-4xl">
          PARTIDOS Y RESULTADOS
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-ink/80">
          Resultados y tabla de posiciones de las ligas que seguimos, vía
          API-Football. En el plan gratuito de la API los datos son de la
          última temporada completa disponible, no en vivo.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {leagues.map((league) => (
            <button
              key={league.id}
              type="button"
              onClick={() => setActiveLeague(league)}
              className={`rounded-full border-2 border-ink px-4 py-1.5 text-xs font-semibold transition sm:text-sm ${
                activeLeague.id === league.id
                  ? 'bg-rust text-cream'
                  : 'bg-cream text-ink hover:bg-ink/5'
              }`}
            >
              {league.name}
            </button>
          ))}
        </div>

        <div className="mt-10 text-left">
          {error?.includes('API_FOOTBALL_KEY') ? (
            <p className="rounded-xl border-4 border-dashed border-ink/30 bg-cream p-6 text-center text-sm text-ink/60">
              Esta seccion se conecta a API-Football para traer datos en vivo.
              Falta configurar la API key (<code>API_FOOTBALL_KEY</code>) en
              Netlify para que se muestren los partidos reales.
            </p>
          ) : loading ? (
            <p className="text-center text-ink/50">Cargando {activeLeague.name}...</p>
          ) : error ? (
            <p className="text-center text-ink/50">
              No se pudo cargar {activeLeague.name} ahora. Probá de nuevo más tarde.
            </p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border-4 border-ink bg-cream p-5 shadow-[4px_4px_0_0_rgba(31,36,34,1)]">
                <h3 className="mb-2 font-display text-sm text-maroon">
                  ULTIMOS RESULTADOS
                </h3>
                <ul>
                  {data?.recent?.map((fixture) => (
                    <MatchRow key={fixture.fixture.id} fixture={fixture} />
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border-4 border-ink bg-cream p-5 shadow-[4px_4px_0_0_rgba(31,36,34,1)]">
                <h3 className="mb-2 font-display text-sm text-maroon">
                  TABLA DE POSICIONES
                </h3>
                <Standings rows={data?.standings} />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
