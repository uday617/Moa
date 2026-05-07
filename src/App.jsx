import { useEffect, useRef } from 'react'
import Navbar from './components/Navbar'
import SectionDotNav from './components/SectionDotNav'
import Footer from './components/Footer'
import CinematicLoader from './components/CinematicLoader'

import FloatingDeckNav from './components/FloatingDeckNav'
import PremiumStats from './components/PremiumStats'
import GlobalReach from './sections/GlobalReach'
import useCinematicScroll from './hooks/useCinematicScroll'

import Hero from './sections/Hero'
import WhyMOA from './sections/WhyMOA'
import Retail from './sections/Retail'
import Luxury from './sections/Luxury'
import Leasing from './sections/Leasing'
import Dining from './sections/Dining'
import Entertainment from './sections/Entertainment'
import Events from './sections/Events'
import Venues from './sections/Venues'
import Sponsorship from './sections/Sponsorship'
import Contact from './sections/Contact'

export default function App() {
  useCinematicScroll()

  return (
    <div className="min-h-screen overflow-x-hidden bg-black text-white">
      <CinematicLoader />
      <FloatingDeckNav />
      <Navbar />
      <PremiumStats />
      <GlobalReach />
      <SectionDotNav />
      <div>
        <Hero />
        <WhyMOA />
        <Retail />
        <Luxury />
        <Leasing />
        <Dining />
        <Entertainment />
        <Events />
        <Venues />
        <Sponsorship />
        <Contact />
        <Footer />
      </div>
    </div>
  )
}
