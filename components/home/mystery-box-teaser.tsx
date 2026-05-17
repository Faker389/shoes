'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

export function MysteryBoxTeaser() {
  const tiers = [
    { name: 'BRONZE', price: 79 },
    { name: 'SILVER', price: 149 },
    { name: 'GOLD', price: 299 },
  ]

  return (
    <section className="relative overflow-hidden bg-brand-black px-5 py-24 lg:px-12 lg:py-[100px]">
      {/* Background ? */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <span className="font-display text-[300px] text-white/[0.08] md:text-[400px]">?</span>
      </div>

      <div className="relative mx-auto max-w-[1440px] text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Overline */}
          <span className="mb-4 inline-block font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-brand-red">
            MYSTERY
          </span>

          {/* Headline */}
          <h2 className="font-display text-5xl uppercase text-white md:text-[64px]">
            WHAT&apos;S IN THE BOX?
          </h2>

          {/* Description */}
          <p className="mx-auto mt-6 max-w-lg font-sans text-lg leading-relaxed text-brand-gray-300">
            Pick a tier. Give us your size. We send you an authenticated shoe — below resale value, guaranteed to be fire.
          </p>

          {/* CTA */}
          <Link
            href="/mystery-box"
            className="mx-auto mt-10 flex h-[52px] w-full max-w-sm items-center justify-center bg-brand-red font-display text-lg tracking-wider text-white transition-colors hover:bg-brand-red-dark"
          >
            EXPLORE MYSTERY BOXES
          </Link>

          {/* Tier Pills */}
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            {tiers.map((tier) => (
              <span
                key={tier.name}
                className="border border-white px-4 py-2 font-sans text-sm text-white"
              >
                {tier.name} · &euro;{tier.price}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
