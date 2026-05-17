'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'

export function HeroSection() {
  return (
    <section className="min-h-screen bg-brand-black">
      <div className="mx-auto flex min-h-screen max-w-[1440px] flex-col lg:flex-row">
        {/* Image Side */}
        <div className="group relative h-[50vh] w-full lg:h-auto lg:w-[60%]">
          <Image
            src="https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=1200&q=80"
            alt="Premium sneaker"
            fill
            className="object-cover transition-transform duration-[600ms] ease-out group-hover:scale-[1.02]"
            priority
          />
        </div>

        {/* Text Side */}
        <div className="flex w-full items-center px-5 py-16 lg:w-[40%] lg:px-12 lg:py-0">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-[420px]"
          >
            {/* Overline */}
            <span className="mb-4 inline-block font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-brand-red">
              AUTHENTICATED RESALE
            </span>

            {/* Headline */}
            <h1 className="font-display text-[clamp(72px,9vw,110px)] uppercase leading-[0.9] text-white">
              REAL SHOES.
              <br />
              <span className="relative inline-block">
                REAL PRICE.
                <span className="absolute -bottom-2 left-0 h-1 w-full bg-brand-red" />
              </span>
            </h1>

            {/* Body Copy */}
            <p className="mt-6 font-sans text-lg leading-relaxed text-brand-gray-300">
              We buy what drops. We verify what matters. You pay less than the resale market — every single time.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-col gap-3.5">
              <Link
                href="/shop"
                className="flex h-[52px] w-full items-center justify-center bg-brand-red font-display text-lg tracking-wider text-white transition-colors hover:bg-brand-red-dark"
              >
                SHOP ALL SHOES
              </Link>
              <Link
                href="/about#how-it-works"
                className="flex h-[52px] w-full items-center justify-center border border-white font-display text-lg tracking-wider text-white transition-colors hover:bg-white hover:text-brand-black"
              >
                HOW IT WORKS
              </Link>
            </div>

            {/* Trust Row */}
            <div className="mt-6 flex flex-wrap gap-4 font-sans text-xs text-brand-gray-500">
              <span>&#10003; 100% Authentic</span>
              <span>&#10003; Below Resale Price</span>
              <span>&#10003; Free Returns</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
