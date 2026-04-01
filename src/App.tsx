import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustBadges from './components/TrustBadges'
import BentoGrid from './components/BentoGrid'
import MenuPreview from './components/MenuPreview'
import Testimonials from './components/Testimonials'
import CTABanner from './components/CTABanner'
import Newsletter from './components/Newsletter'
import Footer from './components/Footer'
import './index.css'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustBadges />
        <BentoGrid />
        <MenuPreview />
        <Testimonials />
        <CTABanner />
        <Newsletter />
      </main>
      <Footer />
    </>
  )
}

export default App
