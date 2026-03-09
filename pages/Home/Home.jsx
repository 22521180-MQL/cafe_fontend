import React from 'react'
import styles from './Home.module.css'
import HeroSection from '../../components/home/HeroSection'
import CallToAction from '../../components/home/CallToAction'
import Card from '../../components/home/Card'
import { Link } from 'react-router-dom'

export default function Home(){
  return (
    <div>
      <HeroSection />

      <Card />

      <CallToAction />
    </div>
  )
}
