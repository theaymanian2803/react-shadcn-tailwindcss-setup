import React from 'react'
import { Card, CardContent } from '@/components/ui/card'

const categories = [
  {
    name: 'Luxe Lagoon Lounge',
    count: '420+ Products',
    img: 'https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&q=80&w=400',
  },
  {
    name: 'Nova Nesting Side Tables',
    count: '180+ Products',
    img: 'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&q=80&w=400',
  },
  {
    name: 'Nook Reading Chair',
    count: '200+ Products',
    img: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?auto=format&fit=crop&q=80&w=400',
  },
  {
    name: 'Wooden Bookshelf',
    count: '80+ Products',
    img: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?auto=format&fit=crop&q=80&w=400',
  },
]

const TopCategories = () => {
  return (
    <section className="container mx-auto px-6">
      <div className="mb-12 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
        <h2 className="text-3xl font-bold tracking-tight text-stone-900 md:text-4xl">
          Our Top Category
        </h2>
        <p className="max-w-sm text-sm text-stone-500 md:text-right">
          Furniflow TNC: Adaptable furniture that seamlessly fits your lifestyle.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((cat, idx) => (
          <div key={idx} className="group cursor-pointer space-y-3">
            <Card className="overflow-hidden border-none shadow-none rounded-xl bg-stone-100">
              <CardContent className="p-0">
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src={cat.img}
                    alt={cat.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
              </CardContent>
            </Card>
            <div>
              <h3 className="text-lg font-semibold leading-tight">{cat.name}</h3>
              <p className="text-sm text-stone-500">{cat.count} Available</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default TopCategories
