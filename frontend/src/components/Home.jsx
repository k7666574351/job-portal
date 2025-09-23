import React from 'react'
import Navbar from './shared/Navbar'
import HeroSection from './HeroSection'
import CatergoryCarousel from './CatergoryCarousel'
import LatestJob from './LatestJob'
import Footer from './Footer'
import useGetAllJobs from '../hooks/useGetAllJobs'


const Home = () => {
  useGetAllJobs();
  return (
    <div>
        <Navbar />
        <HeroSection/>
        <CatergoryCarousel/>
        <LatestJob/>
        <Footer/>
    </div>
  )
}

export default Home