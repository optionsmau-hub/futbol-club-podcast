import hostPhoto from '../assets/daniel-rengel.webp'

const host = {
  name: 'Daniel Rengel',
  role: 'Conductor',
  origin: 'Guarenas, Venezuela',
  bio: 'Fanático del fútbol de toda la vida y estudiante de Comunicación Social, con el sueño de siempre de trabajar en el mundo del deporte. Hoy lo cumple contando, episodio a episodio, todo lo que pasa en las ligas más grandes del fútbol.',
}

export default function About() {
  return (
    <section id="sobre" className="bg-teal/15 px-6 py-20">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="font-display text-3xl text-maroon sm:text-4xl">
          SOBRE EL SHOW
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-ink/80">
          Futbol Club Podcast nace para informar todo lo que pasa en las ligas
          más grandes del fútbol: resultados, fichajes y el análisis de cada
          fecha, sin vueltas.
        </p>

        <div className="mx-auto mt-12 max-w-md rounded-2xl border-4 border-ink bg-cream p-8 shadow-[4px_4px_0_0_rgba(31,36,34,1)]">
          <img
            src={hostPhoto}
            alt={host.name}
            className="mx-auto mb-4 h-24 w-24 rounded-full border-4 border-ink object-cover"
          />
          <h3 className="font-display text-xl text-maroon">{host.name}</h3>
          <p className="mb-1 text-sm font-semibold uppercase tracking-wide text-rust">
            {host.role}
          </p>
          <p className="mb-3 text-xs text-ink/50">{host.origin}</p>
          <p className="text-sm text-ink/70">{host.bio}</p>
        </div>
      </div>
    </section>
  )
}
