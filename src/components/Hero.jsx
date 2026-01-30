import React from 'react'
import { Button } from '@/components/ui/button'

const Hero = () => {
  return (
    <section className="bg-[#fcfcfc] px-6 py-20 lg:py-32">
      <div className="container mx-auto grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
        {/* Text Content */}
        <div className="space-y-8">
          <h1 className="text-5xl font-medium leading-[1.1] tracking-tight text-stone-900 lg:text-7xl">
            Furnish Your Dreams <br />
            <span className="font-serif italic text-stone-500">Timeless Pieces</span> for <br />
            Inspired Living
          </h1>
          <p className="max-w-md text-lg text-stone-500 leading-relaxed">
            Transform your living spaces with our exquisite collection of handcrafted furniture,
            meticulously designed to blend style with functionality.
          </p>

          <Button
            size="lg"
            className="rounded-full bg-stone-900 px-8 py-6 text-base font-medium hover:bg-stone-800">
            Shop Now
          </Button>
        </div>

        {/* Hero Image */}
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-stone-100 shadow-xl">
          <img
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1000&auto=format&fit=crop"
            alt="Modern Living Room"
            className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
          />
        </div>
      </div>
    </section>
  )
}

export default Hero
