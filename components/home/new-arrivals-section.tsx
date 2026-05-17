'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ProductCard } from '@/components/product-card'
import { getNewArrivals } from '@/lib/products'

export function NewArrivalsSection() {
  const products = getNewArrivals()

  return (
    <section className="bg-brand-black px-5 py-24 lg:px-12 lg:py-[100px]">
      <div className="mx-auto max-w-[1440px]">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="mb-2 block font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-brand-red">
            NEW IN
          </span>
          <h2 className="font-display text-[56px] uppercase text-white">JUST LANDED</h2>
        </motion.div>

        {/* Product Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.slice(0, 8).map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} variant="dark" />
          ))}
        </div>

        {/* View All Link */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-right"
        >
          <Link
            href="/new-arrivals"
            className="font-sans text-sm font-semibold text-brand-red transition-colors hover:underline"
          >
            VIEW ALL NEW ARRIVALS &rarr;
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
