import React from 'react'
import useReveal from './lib/useReveal.js'
import useFx from './lib/useFx.js'
import Marquee from './components/Marquee.jsx'
import MobileBar from './components/MobileBar.jsx'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Collection from './components/Collection.jsx'
import Gallery from './components/Gallery.jsx'
import Experience from './components/Experience.jsx'
import Services from './components/Services.jsx'
import Why from './components/Why.jsx'
import Reels from './components/Reels.jsx'
import Testimonials from './components/Testimonials.jsx'
import Booking from './components/Booking.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  useReveal()
  useFx()
  return (
    <>
      <a className="skip" href="#gallery">Skip to gallery</a>
      <span className="sp" aria-hidden="true" />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Collection />
        <Gallery />
        <Experience />
        <Services />
        <Why />
        <Reels />
        <Testimonials />
        <Booking />
        <Contact />
      </main>
      <Footer />
      <MobileBar />
    </>
  )
}
