import React from 'react'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter } from '@/components/ui/card'

// Mock Data
const products = [
  {
    name: 'Lagoon Patio Chair',
    price: '$80.00 USD',
    img: 'https://images.unsplash.com/photo-1586158291800-26f966974b56?auto=format&fit=crop&q=80&w=400',
  },
  {
    name: 'Nova Nest Armchair',
    price: '$120.00 USD',
    img: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&q=80&w=400',
  },
  {
    name: 'Moonlit Muse Chair',
    price: '$95.00 USD',
    img: 'https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&q=80&w=400',
  },
  {
    name: 'Wooden Bookshelf',
    price: '$62.50 USD',
    img: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&q=80&w=400',
  },
]

const FeaturedProducts = () => {
  return (
    <section className="container mx-auto px-6 text-center">
      <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">Featured Products</h2>
      <p className="mx-auto mb-10 max-w-2xl text-stone-500">
        Experience sophistication with every piece where elegance meets practicality.
      </p>
      <Tabs defaultValue="all" className="w-full">
        <div className="flex justify-center mb-10">
          <TabsList className="bg-transparent h-auto p-0 gap-6">
            {['All', 'Sofa', 'Chair', 'Lamp', 'Table'].map((tab) => (
              <TabsTrigger
                key={tab}
                value={tab.toLowerCase()}
                className="bg-transparent p-0 pb-2 text-stone-400 text-base rounded-none data-[state=active]:bg-transparent data-[state=active]:text-black data-[state=active]:border-b-2 data-[state=active]:border-black data-[state=active]:shadow-none">
                {tab}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
        <TabsContent value="all" className="mt-0">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product, idx) => (
              <Card key={idx} className="group border-none shadow-none text-left">
                <CardContent className="p-0 mb-4">
                  <div className="relative aspect-square overflow-hidden rounded-xl bg-stone-100 flex items-center justify-center">
                    <img
                      src={product.img}
                      alt={product.name}
                      className="h-4/5 w-4/5 object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-110"
                    />
                    <Button
                      className="absolute bottom-4 opacity-0 shadow-lg transition-all duration-300 group-hover:bottom-6 group-hover:opacity-100 rounded-full"
                      size="sm">
                      Add to Cart
                    </Button>
                  </div>
                </CardContent>
                <CardFooter className="flex-col items-start p-0">
                  <h3 className="font-semibold text-lg">{product.name}</h3>
                  <p className="text-sm text-stone-500">Combination of wood and wool</p>
                  <p className="mt-2 font-bold text-stone-900">{product.price}</p>
                </CardFooter>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </section>
  )
}

export default FeaturedProducts
