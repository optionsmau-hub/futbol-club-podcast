const TwitchIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M4 2 2 6.5v13h5V22l3.5-2.5H14L21 13V2H4zm15 10-3.5 3.5h-3.5L9 18.5V15.5H5.5V3.5h13.5V12z" />
    <rect x="13" y="6.5" width="2" height="5" />
    <rect x="8.5" y="6.5" width="2" height="5" />
  </svg>
)

export default function TwitchPromo() {
  return (
    <section id="twitch" className="bg-ink px-6 py-20 text-cream">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-5 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full border-4 border-cream bg-[#9146FF] text-cream">
          <TwitchIcon className="h-8 w-8" />
        </span>
        <h2 className="font-display text-3xl sm:text-4xl">EN VIVO EN TWITCH</h2>
        <p className="max-w-xl text-cream/80">
          Sumate al canal de Twitch de Daniel para ver las grabaciones de
          nuestras partidas de <span className="font-semibold text-cream">FIFA</span> y{' '}
          <span className="font-semibold text-cream">GTA VI</span> — futbol
          dentro y fuera de la cancha.
        </p>
        <a
          href="https://twitch.tv/danieldanolo"
          target="_blank"
          rel="noreferrer"
          className="mt-2 inline-flex items-center gap-3 rounded-full border-4 border-cream bg-[#9146FF] px-8 py-3 font-display text-sm text-cream shadow-[4px_4px_0_0_rgba(243,232,207,1)] transition hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none sm:text-base"
        >
          <TwitchIcon className="h-5 w-5" />
          Seguir en Twitch
        </a>
      </div>
    </section>
  )
}
