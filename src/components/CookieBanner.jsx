import { useEffect, useState } from 'react'
import { getConsent, setConsent } from '../lib/cookieConsent'

export default function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    setVisible(getConsent() === null)
  }, [])

  function choose(choice) {
    setConsent(choice)
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t-4 border-ink bg-ink px-6 py-4 text-cream">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-3 text-center sm:flex-row sm:justify-between sm:text-left">
        <p className="text-sm text-cream/80">
          Usamos almacenamiento local para cachear resultados y noticias.
          Cuando sumemos estadisticas de visitas vamos a usar cookies — tu
          eleccion ahora define si las aceptas cuando eso pase.
        </p>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => choose('rejected')}
            className="rounded-full border-2 border-cream/40 px-4 py-1.5 text-xs font-semibold text-cream/80 transition hover:border-cream hover:text-cream"
          >
            Rechazar
          </button>
          <button
            type="button"
            onClick={() => choose('accepted')}
            className="rounded-full border-2 border-cream bg-rust px-4 py-1.5 text-xs font-semibold text-cream transition hover:bg-rust/80"
          >
            Aceptar
          </button>
        </div>
      </div>
    </div>
  )
}
