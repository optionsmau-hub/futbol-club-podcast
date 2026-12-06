const hosts = [
  {
    name: 'Host 1',
    role: 'Conductor',
    bio: 'Fanatico del futbol de toda la vida. Ve todos los partidos, aunque no juegue nadie que conozca.',
  },
  {
    name: 'Host 2',
    role: 'Analista',
    bio: 'El que siempre tiene la estadistica justa para ganar la discusion del grupo de WhatsApp.',
  },
  {
    name: 'Host 3',
    role: 'Invitado fijo',
    bio: 'Llega tarde, opina fuerte y nunca falta a la grabacion.',
  },
]

export default function About() {
  return (
    <section id="sobre" className="bg-teal/15 px-6 py-20">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="font-display text-3xl text-maroon sm:text-4xl">
          SOBRE EL SHOW
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-ink/80">
          Un podcast hecho por amigos para hablar de lo que mas nos apasiona:
          el futbol. Cada semana repasamos la fecha, debatimos sin filtro y nos
          reimos de nuestros propios pronosticos fallidos.
        </p>
        <p className="mx-auto mt-2 max-w-2xl text-sm italic text-ink/50">
          (Seccion de ejemplo — los nombres y bios de los hosts son
          placeholder, listos para que los reemplacen con los datos reales.)
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {hosts.map((host) => (
            <div
              key={host.name}
              className="rounded-2xl border-4 border-ink bg-cream p-6 shadow-[4px_4px_0_0_rgba(31,36,34,1)]"
            >
              <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full border-4 border-ink bg-mustard font-display text-2xl text-ink">
                {host.name.charAt(0)}
              </div>
              <h3 className="font-display text-lg text-maroon">{host.name}</h3>
              <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-rust">
                {host.role}
              </p>
              <p className="text-sm text-ink/70">{host.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
