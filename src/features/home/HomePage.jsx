import AboutSection from './AboutSection.jsx'
import Hero from './Hero.jsx'
import BookingDialog from '../booking/BookingDialog.jsx'
import ContactSection from '../contact/ContactSection.jsx'
import LocationSection from '../location/LocationSection.jsx'
import ServicesSection from '../services/ServicesSection.jsx'

export default function HomePage() {
  return (
    <main className="page-container space-y-8 py-8">
      <Hero />
      <AboutSection />
      <ServicesSection />
      <LocationSection />
      <ContactSection />
      <BookingDialog />
    </main>
  )
}
