'use client'

import { motion } from 'framer-motion'
import { IconPackage, IconShieldCheck, IconTag, IconTruck } from '@tabler/icons-react'

const steps = [
  {
    icon: IconPackage,
    title: 'We Source',
    description: 'We buy authenticated pairs post-hype from verified sources worldwide.',
  },
  {
    icon: IconShieldCheck,
    title: 'We Verify',
    description: 'Every shoe is physically inspected. Fake? Rejected. No exceptions.',
  },
  {
    icon: IconTag,
    title: 'We Price Below Market',
    description: 'We check current resale averages and price below them. Always.',
  },
  {
    icon: IconTruck,
    title: 'You Wear',
    description: 'Ships within 2 business days. Free returns within 30 days.',
  },
]

export function HowItWorksSection() {
  return (
    <section className="bg-brand-gray-100 px-5 py-24 lg:px-12 lg:py-[100px]">
      <div className="mx-auto max-w-[1440px]">
        {/* Header */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center font-display text-[56px] uppercase text-brand-black"
        >
          HOW IT WORKS
        </motion.h2>

        {/* Steps Grid */}
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative text-center lg:text-left"
            >
              {/* Step Number (Background) */}
              <span className="absolute -top-4 left-1/2 -translate-x-1/2 font-display text-[80px] text-brand-red/20 lg:left-0 lg:translate-x-0">
                {index + 1}
              </span>

              {/* Icon */}
              <div className="relative mb-4 flex justify-center lg:justify-start">
                <step.icon size={32} className="text-brand-black" strokeWidth={1.5} />
              </div>

              {/* Title */}
              <h3 className="relative font-display text-2xl uppercase text-brand-black">
                {step.title}
              </h3>

              {/* Description */}
              <p className="relative mt-3 max-w-[160px] font-sans text-[15px] leading-relaxed text-brand-gray-700 lg:mx-0 mx-auto">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
