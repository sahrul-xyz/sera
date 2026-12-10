import { useState } from 'react'
import CtaBand from '@/components/CtaBand'
import Faq from '@/components/Faq'
import FeaturedProperties from '@/components/FeaturedProperties'
import Hero from '@/components/Hero'
import HowItWorks from '@/components/HowItWorks'
import Principles from '@/components/Principles'
import Stats from '@/components/Stats'
import { emptyFilters, type Filters } from '@/data/filters'
import Reveal from '@/components/Reveal'

export default function Home() {
  const [filters, setFilters] = useState<Filters>(emptyFilters)

  return (
    <>
      <Hero />
      <Reveal><Stats /></Reveal>
      <Reveal><FeaturedProperties filters={filters} onChange={setFilters} /></Reveal>
      <Reveal><HowItWorks /></Reveal>
      <Reveal><Principles /></Reveal>
      <Reveal><CtaBand /></Reveal>
      <Reveal><Faq /></Reveal>
    </>
  )
}
