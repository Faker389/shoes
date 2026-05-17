'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { getLimitedProducts } from '@/lib/products'

export function LimitedEditionSection() {
  const products = getLimitedProducts().slice(0, 3)

  return (
    <section className="bg-brand-gray-100 px-5 py-24 lg:px-12 lg:py-[100px]">
      <div className="mx-auto max-w-[1440px]">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="mb-2 block font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-brand-black">
            HAND-PICKED
          </span>
          <h2 className="font-display text-[56px] uppercase text-brand-black">RARE FINDS</h2>
          <p className="mt-2 max-w-md font-sans text-base text-brand-gray-700">
            Post-hype. Pre-legend. These pieces don&apos;t come back.
          </p>
        </motion.div>

        {/* Asymmetric Grid */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Hero Card - Spans Full Height */}
          {products[0] && (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="group relative row-span-2 aspect-[3/4] overflow-hidden lg:aspect-auto"
            >
              <Link href={`/shop/${products[0].slug}`} className="block h-full">
                <Image
                  src={products[0].images[0]}
                  alt={`${products[0].brand} ${products[0].name}`}
                  fill
                  className="object-cover transition-transform duration-[350ms] ease-out group-hover:scale-[1.04]"
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                
                {/* Limited Badge */}
                <span className="absolute left-6 top-6 border border-brand-red px-3 py-1 font-sans text-[11px] font-medium uppercase text-brand-red">
                  LIMITED
                </span>
                
                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="font-display text-3xl text-white">{products[0].name}</h3>
                  <p className="mt-1 font-sans text-sm text-white/80">
                    No. {products[0].limitedRemaining} of {products[0].limitedCount}
                  </p>
                  <p className="mt-2 font-sans text-xl font-semibold text-white">
                    &euro;{products[0].price}
                  </p>
                  
                  {/* Hover Text */}
                  <span className="mt-4 inline-block font-sans text-sm font-semibold text-brand-red opacity-0 transition-opacity group-hover:opacity-100">
                    SHOP NOW &rarr;
                  </span>
                </div>
              </Link>
            </motion.div>
          )}

          {/* Smaller Cards */}
          <div className="grid gap-6">
            {products.slice(1, 3).map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                className="group relative aspect-[16/9] overflow-hidden"
              >
                <Link href={`/shop/${product.slug}`} className="block h-full">
                  <Image
                    src={product.images[0]}
                    alt={`${product.brand} ${product.name}`}
                    fill
                    className="object-cover transition-transform duration-[350ms] ease-out group-hover:scale-[1.04]"
                  />
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-colors group-hover:bg-black/50" />
                  
                  {/* Limited Badge */}
                  <span className="absolute left-6 top-6 border border-brand-red px-3 py-1 font-sans text-[11px] font-medium uppercase text-brand-red">
                    LIMITED
                  </span>
                  
                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="font-display text-2xl text-white">{product.name}</h3>
                    <p className="mt-1 font-sans text-sm text-white/80">
                      No. {product.limitedRemaining} of {product.limitedCount}
                    </p>
                    <p className="mt-2 font-sans text-lg font-semibold text-white">
                      &euro;{product.price}
                    </p>
                    
                    {/* Hover Text */}
                    <span className="mt-3 inline-block font-sans text-sm font-semibold text-brand-red opacity-0 transition-opacity group-hover:opacity-100">
                      SHOP NOW &rarr;
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
