import React from 'react'
import Hero from '@/components/Hero'
import TopCategories from '@/components/TopCategories'
import FeaturedProducts from '@/components/FeaturedProducts'
import CollectionsGrid from '@/components/CollectionsGrid'
import Newsletter from '@/components/Newsletter'

const Home = () => {
  return (
    <main className="space-y-24 pb-20">
      <Hero />

      <TopCategories />

      <FeaturedProducts />

      <CollectionsGrid />

      <Newsletter />
    </main>
  )
}

export default Home
