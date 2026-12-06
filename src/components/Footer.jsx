export default function Footer() {
  return (
    <footer className="border-t-4 border-ink bg-ink px-6 py-6 text-center text-sm text-cream/70">
      <p>
        © {new Date().getFullYear()} Futbol Club Podcast. Todos los derechos
        reservados.
      </p>
      <a
        href="https://makerkin.studio/"
        target="_blank"
        rel="noreferrer"
        className="mt-3 inline-flex items-center gap-2 text-xs text-cream/50 transition hover:text-cream"
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-full border border-cream/40 font-display text-[10px]">
          M
        </span>
        Hecho por MakerKin
      </a>
    </footer>
  )
}
