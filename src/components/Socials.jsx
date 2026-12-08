import { socials } from '../data/socials.jsx'

export default function Socials() {
  return (
    <section id="redes" className="px-6 py-20">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="font-display text-3xl text-maroon sm:text-4xl">
          ACTIVO EN ESTAS PLATAFORMAS Y REDES!
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-ink/80">
          Todavia no estamos en plataformas de podcast, pero nos encuentran en
          todas las redes. Apenas publiquemos en Spotify, YouTube o Apple
          Podcasts, los links van a aparecer aca.
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {socials.map(({ name, handle, url, Icon }) => (
            <a
              key={name}
              href={url}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 rounded-2xl border-4 border-ink bg-cream p-5 text-left shadow-[4px_4px_0_0_rgba(31,36,34,1)] transition hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none"
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-4 border-ink bg-teal text-cream">
                <Icon className="h-7 w-7" />
              </span>
              <span>
                <span className="block font-display text-base text-maroon">
                  {name}
                </span>
                <span className="block text-sm text-ink/70">{handle}</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
