import { useEffect, useRef } from 'react'
import { services } from '../services/services.js'

export default function BookingDialog({ booking, onClose }) {
  const dialogRef = useRef(null)
  const isOpen = booking !== null
  const selectedService = services.find(({ id }) => id === booking?.serviceId)

  useEffect(() => {
    const dialog = dialogRef.current

    if (isOpen && !dialog.open) {
      dialog.showModal()
    } else if (!isOpen && dialog.open) {
      dialog.close()
    }
  }, [isOpen])

  function handleCancel(event) {
    event.preventDefault()
    onClose()
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="booking-title"
      onCancel={handleCancel}
      className="booking-dialog rounded-xl border border-imperial-gold/30 bg-imperial-surface p-6 text-imperial-text"
    >
      <h2 id="booking-title" className="section-title">Agendamento</h2>
      {selectedService && <p className="mt-3">Serviço selecionado: {selectedService.name}</p>}
      <p className="mt-3 text-imperial-muted">Formulário disponível em breve.</p>
      <button type="button" className="button-gold mt-5" onClick={onClose}>
        Fechar
      </button>
    </dialog>
  )
}
