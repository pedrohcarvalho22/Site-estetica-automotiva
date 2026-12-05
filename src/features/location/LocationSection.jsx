import { MapPin } from 'lucide-react'

export default function LocationSection() {
  return (
    <section id="localizacao" className="border-b border-imperial-border">
      <div className="page-container py-10">
        <h2 className="section-title">Localização</h2>
        <p className="mt-3 flex items-center gap-2">
          <MapPin aria-hidden="true" size={20} strokeWidth={1.75} className="text-imperial-gold" />
          Ibirité, Minas Gerais
        </p>
        <p className="mt-2 text-imperial-muted">Endereço, mapa e horário de atendimento em breve.</p>
      </div>
    </section>
  )
}
