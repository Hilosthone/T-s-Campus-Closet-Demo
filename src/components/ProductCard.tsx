import React from 'react'
import type { Product } from './data/products'

const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  return (
    <div className='bg-white rounded-2xl shadow-lg p-5 hover:scale-105 hover:shadow-xl transition-transform duration-300'>
      {/* Product Image */}
      <div className='h-48 flex items-center justify-center bg-[#6B4226] rounded-xl overflow-hidden'>
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className='h-full w-full object-cover'
          />
        ) : (
          <span className='text-3xl font-extrabold text-white'>
            {product.name[0]}
          </span>
        )}
      </div>

      {/* Product Info */}
      <h3 className='mt-4 text-xl font-semibold text-[#4B2E18]'>
        {product.name}
      </h3>
      <p className='text-sm text-[#8B5E3C] italic'>{product.category}</p>
      <p className='mt-3 font-bold text-[#6B4226] text-lg'>{product.price}</p>
    </div>
  )
}

export default ProductCard
