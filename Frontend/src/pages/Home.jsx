import React from 'react'
import HeroSection from '../components/home/HeroSection'
import Feature from '../components/home/Feature'
import Stats from '../components/home/Stats'
import Vision from '../components/home/Vision'
import Footer from '../components/home/Footer'

const Home = () => {
  return (
    <div>
      <HeroSection/>
      <Feature/>
      <Stats/>
      <Vision/>
      <Footer/>
    </div>
  )
}

export default Home
