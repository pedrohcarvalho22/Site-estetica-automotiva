import { ArrowUpRight } from 'lucide-react'
import { services } from './services.js'

export default function ServicesSection({ onOpenBooking }) {
  return (
    <section id="servicos" className="border-b border-imperial-border">
      <div className="page-container py-10">
        <h2 className="section-title">Serviços</h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ id, name }) => (
            <li key={id} className="flex flex-col items-start gap-3 rounded-lg border border-imperial-gold/30 bg-imperial-surface p-4">
              <h3 className="font-display font-semibold">{name}</h3>
              <button
                type="button"
                className="mt-auto inline-flex items-center gap-1 py-1 text-sm text-imperial-gold hover:text-imperial-gold-light"
                aria-label={`Agendar este serviço: ${name}`}
                onClick={() => onOpenBooking(id)}
              >
                Agendar este serviço
                <ArrowUpRight aria-hidden="true" size={16} strokeWidth={1.75} />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
