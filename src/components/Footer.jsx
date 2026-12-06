export default function Footer() {
  return (
    <footer className="border-t-4 border-ink bg-ink px-6 py-6 text-center text-sm text-cream/70">
      <p>
        © {new Date().getFullYear()} Futbol Club Podcast. Todos los derechos
        reservados.
      </p>
    </footer>
  )
}
