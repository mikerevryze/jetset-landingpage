// src/App.jsx
import { useEffect } from 'react'
import { track } from './lib/analytics.js'
import Hero from './components/Hero.jsx'
import Jersey from './components/Jersey.jsx'
import Homework from './components/Homework.jsx'
import Problem from './components/Problem.jsx'
import Prelaunch from './components/Prelaunch.jsx'
import AlwaysOn from './components/AlwaysOn.jsx'
import Roi from './components/Roi.jsx'
import Guarantee from './components/Guarantee.jsx'
import Proof from './components/Proof.jsx'
import Franchisor from './components/Franchisor.jsx'
import BookCall from './components/BookCall.jsx'

export default function App() {
  useEffect(() => {
    track('page_load', {})
  }, [])

  return (
    <main className="min-h-screen bg-ink text-paper">
      <Hero />
      <Jersey />
      <Homework />
      <Problem />
      <Prelaunch />
      <AlwaysOn />
      <Roi />
      <Guarantee />
      <Proof />
      <Franchisor />
      <BookCall />
    </main>
  )
}
