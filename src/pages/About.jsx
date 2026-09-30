import React from 'react'
import { useSearchParams } from 'react-router-dom'
import HeroSection from '../components/HeroSection'
import HeroSection_1 from '../components/HeroSection_1'
import HeroSection_2 from '../components/HeroSection_2'
import HeroSection_3 from '../components/HeroSection_3'
// import HeroSection_1 as HeroSection_4  from '../components/hero/HeroSection_1'

function About() {
  const [searchParams] = useSearchParams();
  const id = searchParams.get('id');

  if (id === "1") {
    return <HeroSection_1 />
  } else if (id === "2") {
    return <HeroSection_2 />
  } else if (id === "3") {
    return <HeroSection_3 />
  }
  // } else if (id === "4") {
  //   return <HeroSection_4 />
  // }

  return <HeroSection />
}

export default About