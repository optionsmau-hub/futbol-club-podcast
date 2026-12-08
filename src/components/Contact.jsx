import { Mail } from 'lucide-react'

const CONTACT_EMAIL = 'futclubpodcast@gmail.com'

export default function Contact() {
  return (
    <section id="contacto" className="bg-maroon px-6 py-20 text-cream">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="font-display text-3xl sm:text-4xl">CONTACTO</h2>
        <p className="mx-auto mt-4 max-w-md text-cream/80">
          Para auspicios, colaboraciones o para mandar tu pronostico de la
          fecha, escríbenos a este correo:
        </p>
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="mt-8 inline-flex items-center gap-3 rounded-full border-4 border-cream bg-rust px-8 py-3 font-display text-sm text-cream shadow-[4px_4px_0_0_rgba(243,232,207,1)] transition hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none sm:text-base"
        >
          <Mail className="h-5 w-5" />
          {CONTACT_EMAIL}
        </a>
      </div>
    </section>
  )
}
