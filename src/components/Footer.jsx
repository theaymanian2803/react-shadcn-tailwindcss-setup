import React from 'react'
import { Link } from 'react-router-dom'
import { Separator } from '@/components/ui/separator'

const Footer = () => {
  return (
    <footer className="bg-white pt-20 pb-10">
      <div className="container mx-auto grid grid-cols-1 gap-12 px-6 md:grid-cols-4 lg:gap-24">
        <div className="md:col-span-2">
          <Link to="/" className="mb-6 block text-xl font-bold uppercase tracking-tighter">
            FurniFlow TNC
          </Link>
          <p className="max-w-sm text-stone-500">
            Discover the art of furnishing with FurniFlow where style meets substance.
          </p>
        </div>
        <div>
          <h4 className="mb-6 font-bold text-stone-900">Pages</h4>
          <ul className="space-y-4 text-sm text-stone-500">
            {['About Us', 'Services', 'Contact'].map((item) => (
              <li key={item}>
                <Link to="#" className="hover:text-stone-900 hover:underline underline-offset-4">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="mb-6 font-bold text-stone-900">Contacts</h4>
          <ul className="space-y-4 text-sm text-stone-500">
            <li>+212 123 456 789</li>
            <li>woodkin@example.com</li>
            <li>17201, Safi, Morocco</li>
          </ul>
        </div>
      </div>

      <Separator className="my-10" />

      <div className="container mx-auto px-6 text-center text-xs text-stone-400">
        <p>Copyright 2026 FurniFlow TNC. All Rights Reserved. Designed by You.</p>
      </div>
    </footer>
  )
}

export default Footer
