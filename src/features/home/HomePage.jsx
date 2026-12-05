import { useState } from 'react'
import AboutSection from './AboutSection.jsx'
import Hero from './Hero.jsx'
import BookingDialog from '../booking/BookingDialog.jsx'
import ContactSection from '../contact/ContactSection.jsx'
import LocationSection from '../location/LocationSection.jsx'
import ServicesSection from '../services/ServicesSection.jsx'

export default function HomePage() {
  const [booking, setBooking] = useState(null)

  function openBooking(serviceId = null) {
    setBooking({ serviceId })
  }

  return (
    <>
      <main>
        <Hero onOpenBooking={openBooking} />
        <AboutSection />
        <ServicesSection onOpenBooking={openBooking} />
        <LocationSection />
        <ContactSection />
      </main>
      <BookingDialog booking={booking} onClose={() => setBooking(null)} />
    </>
  )
}
