'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { useCartStore, useWishlistStore } from '@/lib/store'
import type { Product } from '@/lib/products'

interface ProductCardProps {
  product: Product
  index?: number
  variant?: 'default' | 'dark'
}

export function ProductCard({ product, index = 0, variant = 'default' }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [selectedSize, setSelectedSize] = useState<number | null>(null)
  const addToCart = useCartStore((state) => state.addItem)
  const { addItem: addToWishlist, removeItem: removeFromWishlist, isInWishlist } = useWishlistStore()
  
  const inWishlist = isInWishlist(product.id)
  const availableSizes = product.sizes.filter(s => s.inStock)
  const isDark = variant === 'dark'

  const handleAddToCart = () => {
    if (selectedSize) {
      addToCart(product, selectedSize)
    } else if (availableSizes.length > 0) {
      addToCart(product, availableSizes[0].eu)
    }
  }

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (inWishlist) {
      removeFromWishlist(product.id)
    } else {
      addToWishlist(product)
    }
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false)
        setSelectedSize(null)
      }}
    >
      {/* Image Container */}
      <Link href={`/shop/${product.slug}`} className="relative block aspect-[4/5] overflow-hidden bg-brand-gray-100">
        {/* Main Image */}
        <Image
          src={product.images[0]}
          alt={`${product.brand} ${product.name} - ${product.colorway}`}
          fill
          className={`object-cover transition-transform duration-[350ms] ease-out ${
            isHovered ? 'scale-[1.04]' : 'scale-100'
          }`}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        
        {/* Second Image on Hover */}
        {product.images[1] && (
          <Image
            src={product.images[1]}
            alt={`${product.brand} ${product.name} - ${product.colorway} alternate view`}
            fill
            className={`object-cover transition-opacity duration-300 ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        )}

        {/* Badges */}
        <div className="absolute left-3 top-3 flex flex-col gap-2">
          {product.tags.includes('new') && (
            <span className="bg-brand-red px-2 py-1 font-sans text-[11px] font-medium uppercase text-white">
              NEW
            </span>
          )}
          {product.tags.includes('limited') && (
            <span className="border border-brand-red bg-transparent px-2 py-1 font-sans text-[11px] font-medium uppercase text-brand-red">
              LIMITED
            </span>
          )}
          {product.tags.includes('sale') && (
            <span className="bg-brand-black px-2 py-1 font-sans text-[11px] font-medium uppercase text-white">
              SALE
            </span>
          )}
        </div>

        {/* Condition Badge */}
        <span className="absolute right-3 top-3 bg-white px-2 py-1 font-sans text-[11px] font-medium uppercase text-brand-black">
          {product.condition}
        </span>

        {/* Quick Size Select on Hover */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 10 }}
          className="absolute bottom-14 left-3 right-3"
        >
          <div className="flex flex-wrap gap-1">
            {product.sizes.slice(0, 8).map((size) => (
              <button
                key={size.eu}
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  if (size.inStock) setSelectedSize(size.eu)
                }}
                disabled={!size.inStock}
                className={`h-7 min-w-[32px] px-1 font-sans text-[11px] transition-colors ${
                  !size.inStock
                    ? 'bg-brand-gray-300 text-brand-gray-500 line-through'
                    : selectedSize === size.eu
                    ? 'bg-brand-red text-white'
                    : 'bg-white text-brand-black hover:bg-brand-gray-100'
                }`}
              >
                {size.eu}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Add to Cart Button */}
        <motion.button
          initial={{ y: '100%' }}
          animate={{ y: isHovered ? 0 : '100%' }}
          transition={{ duration: 0.3 }}
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()
            handleAddToCart()
          }}
          className="absolute bottom-0 left-0 right-0 h-11 bg-brand-red font-display text-base tracking-wider text-white transition-colors hover:bg-brand-red-dark"
        >
          ADD TO CART
        </motion.button>

        {/* Wishlist Button */}
        <button
          onClick={handleWishlistToggle}
          className={`absolute right-3 top-12 mt-2 p-1 transition-all ${
            inWishlist ? 'text-brand-red' : 'text-brand-gray-500 hover:text-brand-red'
          }`}
          aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill={inWishlist ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>
      </Link>

      {/* Product Info */}
      <div className="mt-3 space-y-1">
        <p className={`font-sans text-xs uppercase tracking-widest ${isDark ? 'text-brand-gray-300' : 'text-brand-gray-500'}`}>
          {product.brand}
        </p>
        <h3 className={`font-display text-xl ${isDark ? 'text-white' : 'text-brand-black'}`}>
          {product.name}
        </h3>
        <p className={`font-sans text-[13px] ${isDark ? 'text-brand-gray-300' : 'text-brand-gray-500'}`}>
          {product.colorway}
        </p>
        <div className="flex items-center gap-3 pt-1">
          <span className={`font-sans text-base font-semibold ${isDark ? 'text-white' : 'text-brand-black'}`}>
            &euro;{product.price}
          </span>
          <span className="font-sans text-[13px] text-brand-gray-500 line-through">
            Resale avg: &euro;{product.resaleAvgPrice}
          </span>
        </div>
      </div>
    </motion.article>
  )
}
