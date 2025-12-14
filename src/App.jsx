import React from 'react'
import Hero from './components/Hero'
import NavBar from './components/NavBar'
import Reviews from './components/Reviews'
import Services from './components/Services'
import SelectedWork from './components/Projects'
import Footer from './components/Footer'


const App = () => {
  return (
    <>
    <NavBar />
    <Hero />
    <Reviews />
    <Services />
    <SelectedWork />
    <Footer />
    </>
  )
}

export default App