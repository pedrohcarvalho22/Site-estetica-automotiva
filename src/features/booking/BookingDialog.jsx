import { useState, useEffect } from 'react'
import { SERVICE_SELECT_EVENT } from '../services/servicesData.js'

export default function BookingDialog() {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedService, setSelectedService] = useState(null)

  function handleServiceSelected(event) {
    setSelectedService(event.detail)
    setIsOpen(true)
  }

  useEffect(() => {

    window.addEventListener(
      SERVICE_SELECT_EVENT,
      handleServiceSelected
    )
    return () => {
      window.removeEventListener(
        SERVICE_SELECT_EVENT,
        handleServiceSelected
      )
    }

  }, [])

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-lg rounded-lg border border-imperial-border bg-imperial-surface p-6">
            <h2>Agendamento</h2>

            <p>Serviço: {selectedService?.name}</p>

            <button onClick={() => setIsOpen(false)}>
              Fechar
            </button>
          </div>
        </div>
      )}
    </>
  )
}