import React from 'react'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Features from './components/Features'
import Footer from './components/Footer'
import FAQ from './components/FAQ'



const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <Features />
      <FAQ />
      <Footer />
    </div>
  )
}

export default App