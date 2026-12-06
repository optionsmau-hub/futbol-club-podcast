import { useCachedFetch } from '../hooks/useCachedFetch'

const CATEGORY_LABEL = {
  fichajes: 'Fichajes',
  general: 'Noticias',
}

export default function News() {
  const { data, loading, error } = useCachedFetch('/.netlify/functions/news')

  return (
    <section id="noticias" className="px-6 py-20">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="font-display text-3xl text-maroon sm:text-4xl">
          FICHAJES Y NOTICIAS
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-ink/80">
          Titulares de fuentes deportivas internacionales, actualizados
          automaticamente. Cada card te lleva a la nota completa en la fuente
          original.
        </p>

        <div className="mt-10 text-left">
          {loading ? (
            <p className="text-center text-ink/50">Cargando titulares...</p>
          ) : error ? (
            <p className="text-center text-ink/50">
              No se pudieron cargar las noticias ahora. Probá de nuevo más tarde.
            </p>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {data?.headlines?.map((item) => (
                <a
                  key={item.link}
                  href={item.link}
                  target="_blank"
                  rel="noreferrer"
                  className="flex flex-col gap-2 rounded-2xl border-4 border-ink bg-cream p-5 shadow-[4px_4px_0_0_rgba(31,36,34,1)] transition hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none"
                >
                  <span className="flex items-center justify-between text-xs font-semibold uppercase tracking-wide">
                    <span className="text-rust">{CATEGORY_LABEL[item.category]}</span>
                    <span className="text-ink/40">{item.source}</span>
                  </span>
                  <span className="font-semibold text-ink">{item.title}</span>
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
