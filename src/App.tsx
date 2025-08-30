import React, { useState } from 'react'
import Navbar from './components/Navbar'
import ProductCard from './components/ProductCard'
import { products } from './components/data/products' 
import './index.css'

const App: React.FC = () => {
  const categories = ['All', ...new Set(products.map((p) => p.category))]
  const [selected, setSelected] = useState('All')

  const filteredProducts =
    selected === 'All'
      ? products
      : products.filter((p) => p.category === selected)

  return (
    <div className='min-h-screen bg-brown/10'>
      <header className='bg-darkbrown text-white text-center py-6 text-3xl font-bold'>
        T&apos;s Campus Closet
      </header>

      <Navbar
        categories={categories}
        selected={selected}
        onSelect={setSelected}
      />

      <main className='p-6 grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'>
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </main>
    </div>
  )
}

export default App
