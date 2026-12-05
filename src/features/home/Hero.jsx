import { CalendarDays } from 'lucide-react'

export default function Hero({ onOpenBooking }) {
  return (
    <section id="inicio" className="border-b border-imperial-border bg-imperial-surface">
      <div className="page-container py-16 sm:py-24">
        <p className="mb-3 text-imperial-gold">Estética automotiva em Ibirité</p>
        <h1 className="font-display text-4xl font-bold tracking-tight sm:text-6xl">
          Imperial Detail
        </h1>
        <p className="mt-4 text-lg text-imperial-muted">Excelência em cada detalhe.</p>
        <button type="button" className="button-gold mt-7" onClick={() => onOpenBooking()}>
          <CalendarDays aria-hidden="true" size={20} strokeWidth={1.75} />
          Agendar
        </button>
      </div>
    </section>
  )
}
