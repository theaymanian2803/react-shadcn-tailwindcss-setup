import React from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

const Newsletter = () => {
  return (
    <section className="bg-stone-50 py-20">
      <div className="container mx-auto flex flex-col items-center justify-between gap-12 px-6 lg:flex-row">
        <div className="flex items-center gap-8">
          <div className="h-32 w-32 shrink-0 -rotate-6 overflow-hidden rounded-xl shadow-lg border-4 border-white">
            <img
              src="https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&q=80&w=300"
              alt="Chair"
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <p className="mb-1 text-xs font-bold uppercase tracking-widest text-stone-500">
              Join Our Newsletter
            </p>
            <h2 className="text-3xl font-medium text-stone-900 lg:text-4xl">
              Get Discount up to <br />
              <span className="font-serif italic text-stone-600">50% off Today!</span>
            </h2>
          </div>
        </div>
        <div className="w-full max-w-md">
          <div className="flex w-full flex-col gap-3 sm:flex-row">
            <Input
              type="email"
              placeholder="Enter your email here..."
              className="h-12 border-stone-300 bg-transparent px-4 placeholder:text-stone-500 focus-visible:ring-stone-900"
            />
            <Button className="h-12 bg-stone-900 px-8 text-base uppercase tracking-wide hover:bg-stone-800">
              Subscribe
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Newsletter
