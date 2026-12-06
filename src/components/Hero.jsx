import logo from '../assets/logo.webp'

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-teal via-mustard/80 to-cream px-6 pb-20 pt-16 text-center"
    >
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6">
        <img
          src={logo}
          alt="Logo de Futbol Club Podcast: un balon con auriculares sobre un fondo de franjas retro"
          className="h-56 w-56 rounded-full shadow-[0_12px_0_0_rgba(31,36,34,0.9)] sm:h-64 sm:w-64"
        />
        <h1 className="font-display text-4xl leading-tight text-maroon drop-shadow-[2px_2px_0_rgba(243,232,207,1)] sm:text-6xl">
          FUTBOL CLUB
          <br />
          PODCAST
        </h1>
        <p className="max-w-xl text-lg font-medium text-ink/80 sm:text-xl">
          Charlas de futbol sin vueltas: partidazos, polemicas arbitrales y
          el mercado de pases, episodio a episodio.
        </p>
        <a
          href="#redes"
          className="rounded-full border-4 border-ink bg-rust px-8 py-3 font-display text-sm text-cream shadow-[4px_4px_0_0_rgba(31,36,34,1)] transition hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none sm:text-base"
        >
          ESCUCHANOS
        </a>
      </div>
    </section>
  )
}
