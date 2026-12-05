import Header from './Header.jsx'
import Footer from './Footer.jsx'

export default function SiteLayout({ children }) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  )
}
