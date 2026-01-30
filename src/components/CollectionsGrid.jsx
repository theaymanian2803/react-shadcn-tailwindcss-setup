import React from 'react'
import { Link } from 'react-router-dom'

const collections = [
  {
    title: 'NEW ARRIVAL',
    link: '/new',
    img: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&q=80&w=600',
  },
  {
    title: 'CLOCKWATCHER',
    link: '/clocks',
    img: 'https://images.unsplash.com/photo-1563861826100-9cb868c62171?auto=format&fit=crop&q=80&w=600',
  },
  {
    title: 'HANGING LIGHT',
    link: '/lights',
    img: 'https://images.unsplash.com/photo-1513506003013-d3c9a29e2467?auto=format&fit=crop&q=80&w=600',
  },
  {
    title: 'SECTIONAL SOFA',
    link: '/sofas',
    img: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&q=80&w=600',
  },
]

const CollectionsGrid = () => {
  return (
    <section className="container mx-auto px-6">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {collections.map((col, idx) => (
          <div key={idx} className="relative overflow-hidden rounded-2xl bg-stone-50 h-80 group">
            {/* Text Content */}
            <div className="absolute inset-0 z-10 flex flex-col justify-center p-10 items-start w-1/2">
              <h3 className="mb-4 text-xl font-bold tracking-widest uppercase text-stone-900">
                {col.title}
              </h3>
              <Link
                to={col.link}
                className="text-sm font-medium underline decoration-1 underline-offset-4 hover:text-stone-600">
                Shop Now
              </Link>
            </div>

            {/* Image Background */}
            <div className="absolute right-0 top-0 h-full w-2/3 transition-transform duration-700 group-hover:scale-105">
              <img
                src={col.img}
                alt={col.title}
                className="h-full w-full object-cover object-center [mask-image:linear-gradient(to_right,transparent,black_40%)]"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default CollectionsGrid
