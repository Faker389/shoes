'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { IconMinus, IconPlus, IconX } from '@tabler/icons-react'
import { useCartStore } from '@/lib/store'

export function CartDrawer() {
  const { items, isOpen, setIsOpen, removeItem, updateQuantity, totalPrice, totalSavings, clearCart } = useCartStore()
  const FREE_SHIPPING_THRESHOLD = 150
  const shippingProgress = Math.min((totalPrice() / FREE_SHIPPING_THRESHOLD) * 100, 100)
  const remainingForFreeShipping = Math.max(FREE_SHIPPING_THRESHOLD - totalPrice(), 0)

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setIsOpen(false)}
        className="fixed inset-0 z-50 bg-black/60"
      />

      {/* Drawer */}
      <motion.aside
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="fixed bottom-0 right-0 top-0 z-50 flex w-full max-w-[420px] flex-col bg-brand-black"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-brand-gray-700 px-6 py-5">
          <h2 className="font-display text-2xl tracking-wider text-white">YOUR BAG</h2>
          <button
            onClick={() => setIsOpen(false)}
            className="text-brand-gray-300 transition-colors hover:text-white"
            aria-label="Close cart"
          >
            <IconX size={24} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="font-sans text-brand-gray-500">Your bag is empty</p>
              <Link
                href="/shop"
                onClick={() => setIsOpen(false)}
                className="mt-4 font-display text-lg text-brand-red hover:underline"
              >
                START SHOPPING
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              {items.map((item) => (
                <div key={`${item.product.id}-${item.sizeEU}`} className="flex gap-4">
                  {/* Image */}
                  <Link
                    href={`/shop/${item.product.slug}`}
                    onClick={() => setIsOpen(false)}
                    className="relative h-[100px] w-20 shrink-0 overflow-hidden"
                  >
                    <Image
                      src={item.product.images[0]}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                    />
                  </Link>

                  {/* Details */}
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <p className="font-sans text-xs uppercase tracking-widest text-brand-gray-500">
                        {item.product.brand}
                      </p>
                      <Link
                        href={`/shop/${item.product.slug}`}
                        onClick={() => setIsOpen(false)}
                        className="font-display text-lg text-white hover:text-brand-gray-300"
                      >
                        {item.product.name}
                      </Link>
                      <p className="font-sans text-sm text-brand-gray-500">
                        Size: EU {item.sizeEU}
                      </p>
                    </div>

                    <div className="flex items-center justify-between">
                      {/* Quantity Controls */}
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.sizeEU, item.quantity - 1)}
                          className="flex h-7 w-7 items-center justify-center border border-brand-gray-700 text-white transition-colors hover:border-white"
                          aria-label="Decrease quantity"
                        >
                          <IconMinus size={14} />
                        </button>
                        <span className="w-6 text-center font-sans text-sm text-white">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.sizeEU, item.quantity + 1)}
                          className="flex h-7 w-7 items-center justify-center border border-brand-gray-700 text-white transition-colors hover:border-white"
                          aria-label="Increase quantity"
                        >
                          <IconPlus size={14} />
                        </button>
                      </div>

                      {/* Price & Remove */}
                      <div className="flex items-center gap-3">
                        <span className="font-sans text-sm font-semibold text-white">
                          &euro;{item.product.price * item.quantity}
                        </span>
                        <button
                          onClick={() => removeItem(item.product.id, item.sizeEU)}
                          className="text-brand-gray-500 transition-colors hover:text-brand-red"
                          aria-label="Remove item"
                        >
                          <IconX size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-brand-gray-700 px-6 py-5">
            {/* Savings Callout */}
            <div className="mb-4 rounded bg-green-900/30 px-4 py-3">
              <p className="font-sans text-sm font-medium text-green-400">
                You&apos;re saving &euro;{totalSavings()} vs. resale avg
              </p>
            </div>

            {/* Free Shipping Progress */}
            <div className="mb-4">
              {remainingForFreeShipping > 0 ? (
                <p className="mb-2 font-sans text-xs text-brand-gray-300">
                  Add &euro;{remainingForFreeShipping.toFixed(0)} more for free shipping
                </p>
              ) : (
                <p className="mb-2 font-sans text-xs text-green-400">
                  You&apos;ve unlocked free shipping!
                </p>
              )}
              <div className="h-1 w-full bg-brand-gray-700">
                <div
                  className="h-full bg-brand-red transition-all duration-300"
                  style={{ width: `${shippingProgress}%` }}
                />
              </div>
            </div>

            {/* Subtotal */}
            <div className="mb-4 flex items-center justify-between">
              <span className="font-sans text-sm text-brand-gray-300">Subtotal</span>
              <span className="font-sans text-lg font-semibold text-white">
                &euro;{totalPrice()}
              </span>
            </div>

            {/* Checkout Button */}
            <Link
              href="/checkout"
              onClick={() => setIsOpen(false)}
              className="mb-3 flex h-[52px] w-full items-center justify-center bg-brand-red font-display text-xl tracking-wider text-white transition-colors hover:bg-brand-red-dark"
            >
              CHECKOUT
            </Link>

            {/* Continue Shopping */}
            <button
              onClick={() => setIsOpen(false)}
              className="w-full text-center font-sans text-sm text-brand-gray-300 transition-colors hover:text-white"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </motion.aside>
    </>
  )
}
