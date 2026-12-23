import { useEffect, useState } from 'react'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { Hero } from './sections/Hero'
import { Services } from './sections/Services'
import { WhyUs } from './sections/WhyUs'
import { Works } from './sections/Works'
import { Calculator } from './sections/Calculator'
import { Prices } from './sections/Prices'
import { Certificates } from './sections/Certificates'
import { Reviews } from './sections/Reviews'
import { MapContact } from './sections/MapContact'
import { Admin } from './pages/Admin'

function PublicSite() {
  return (
    <div className="min-h-svh bg-[#0a0a0b] text-zinc-100">
      <Header />
      <main>
        <Hero />
        <Services />
        <WhyUs />
        <Works />
        <Calculator />
        <Prices />
        <Certificates />
        <Reviews />
        <MapContact />
      </main>
      <Footer />
    </div>
  )
}

export default function App() {
  const [route, setRoute] = useState(() =>
    typeof window !== 'undefined' && window.location.hash === '#admin' ? 'admin' : 'site'
  )

  useEffect(() => {
    const onHash = () => {
      setRoute(window.location.hash === '#admin' ? 'admin' : 'site')
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  if (route === 'admin') return <Admin />
  return <PublicSite />
}
