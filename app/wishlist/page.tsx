'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { CartDrawer } from '@/components/cart-drawer'
import { AuthModal } from '@/components/auth-modal'
import { ProductCard } from '@/components/product-card'
import { useWishlistStore, useCartStore } from '@/lib/store'

export default function WishlistPage() {
  const { items, removeItem } = useWishlistStore()
  const addToCart = useCartStore((state) => state.addItem)

  const handleMoveToCart = (product: typeof items[0]) => {
    const availableSize = product.sizes.find(s => s.inStock)
    if (availableSize) {
      addToCart(product, availableSize.eu)
      removeItem(product.id)
    }
  }

  return (
    <main className="min-h-screen bg-brand-black">
      <Navbar />

      {/* Page Header */}
      <div className="flex h-20 items-center justify-center bg-brand-black">
        <h1 className="font-display text-5xl uppercase text-white">WISHLIST</h1>
      </div>

      <div className="mx-auto max-w-[1440px] px-5 py-12 lg:px-12">
        {items.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="py-20 text-center"
          >
            <p className="font-sans text-lg text-brand-gray-500">Your wishlist is empty</p>
            <Link
              href="/shop"
              className="mt-6 inline-flex h-12 items-center justify-center bg-brand-red px-8 font-display text-base tracking-wider text-white transition-colors hover:bg-brand-red-dark"
            >
              START SHOPPING
            </Link>
          </motion.div>
        ) : (
          <>
            <p className="mb-8 font-sans text-sm text-brand-gray-500">
              {items.length} {items.length === 1 ? 'item' : 'items'} saved
            </p>
            
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {items.map((product, index) => (
                <div key={product.id} className="group relative">
                  <ProductCard product={product} index={index} variant="dark" />
                  
                  {/* Move to Cart Button */}
                  <button
                    onClick={() => handleMoveToCart(product)}
                    className="mt-3 w-full border border-white py-2 font-display text-sm tracking-wider text-white transition-colors hover:bg-white hover:text-brand-black"
                  >
                    MOVE TO CART
                  </button>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      <Footer />
      <CartDrawer />
      <AuthModal />
    </main>
  )
}
