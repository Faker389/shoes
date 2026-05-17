'use client'

import { motion } from 'framer-motion'
import { IconShieldCheck, IconAccessible, IconUsers, IconSearch, IconPackage, IconCheckbox, IconTag, IconTruck } from '@tabler/icons-react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { CartDrawer } from '@/components/cart-drawer'
import { AuthModal } from '@/components/auth-modal'

const values = [
  {
    title: 'Authenticity',
    description: 'We stake our reputation on every pair. If there\'s any doubt, it doesn\'t ship.',
  },
  {
    title: 'Accessibility',
    description: 'Premium sneakers shouldn\'t require premium markups. We make grails attainable.',
  },
  {
    title: 'Community',
    description: 'We\'re sneakerheads first. Everything we build is for people who share the obsession.',
  },
]

const authSteps = [
  { icon: IconSearch, title: 'Sourcing', description: 'We partner with verified sellers and retailers worldwide to source pairs post-release.' },
  { icon: IconPackage, title: 'Receipt', description: 'Every pair arrives at our authentication center with full provenance documentation.' },
  { icon: IconCheckbox, title: 'Inspection', description: 'Our team physically examines every detail: materials, stitching, glue, shape, and more.' },
  { icon: IconTag, title: 'Verification', description: 'Pairs that pass receive our authenticity guarantee. Those that don\'t are rejected.' },
  { icon: IconTruck, title: 'Delivery', description: 'Authenticated pairs are packaged and shipped to you with our guarantee card.' },
]

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-brand-black">
      <Navbar />

      {/* Hero Section */}
      <section className="flex min-h-[70vh] items-center justify-center px-5 py-24 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl text-center"
        >
          <h1 className="font-display text-6xl uppercase leading-[0.9] text-white md:text-[96px]">
            WE DIDN&apos;T CREATE
            <br />
            <span className="relative inline-block">
              THE HYPE.
              <span className="absolute -bottom-2 left-0 h-1 w-full bg-brand-red" />
            </span>
          </h1>
          <p className="mx-auto mt-12 max-w-xl font-sans text-2xl text-brand-gray-300">
            We just made it affordable.
          </p>
        </motion.div>
      </section>

      {/* Story Section */}
      <section className="bg-brand-gray-100 px-5 py-24 lg:px-12 lg:py-[100px]">
        <div className="mx-auto max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6 font-sans text-lg leading-relaxed text-brand-gray-700"
          >
            <p>
              Storivia was born from frustration. As sneakerheads, we watched release after release sell out instantly, only to reappear on resale platforms at absurd markups. We knew there had to be a better way.
            </p>
            <p>
              We realized that most resale prices are inflated by hype, not value. Six months after a release, the frenzy dies down — but the shoes are just as good. That&apos;s our window. We source authenticated pairs post-hype and pass the savings on to you.
            </p>
            <p>
              Every shoe on Storivia is priced below current market resale value. Every shoe is physically authenticated by our team. No exceptions. No compromises. Just real shoes at real prices.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-brand-gray-100 px-5 pb-24 lg:px-12 lg:pb-[100px]">
        <div className="mx-auto max-w-[1440px]">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16 text-center font-display text-5xl uppercase text-brand-black"
          >
            OUR VALUES
          </motion.h2>

          <div className="grid gap-12 md:grid-cols-3 md:gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <span className="mb-4 block font-sans text-xs font-medium uppercase tracking-[0.2em] text-brand-red">
                  0{index + 1}
                </span>
                <h3 className="font-display text-2xl uppercase text-brand-black">{value.title}</h3>
                <p className="mt-4 font-sans text-[15px] leading-relaxed text-brand-gray-700">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Authenticity Process Section */}
      <section id="how-it-works" className="bg-brand-black px-5 py-24 lg:px-12 lg:py-[100px]">
        <div className="mx-auto max-w-[1440px]">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16 text-center font-display text-5xl uppercase text-white"
          >
            AUTHENTICITY PROCESS
          </motion.h2>

          <div className="relative">
            {/* Connection Line */}
            <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-brand-gray-700 md:block" />

            <div className="space-y-12 md:space-y-0">
              {authSteps.map((step, index) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`flex flex-col items-center gap-6 md:flex-row ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <div className={`inline-block ${index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'}`}>
                      <h3 className="font-display text-2xl uppercase text-white">{step.title}</h3>
                      <p className="mt-2 max-w-xs font-sans text-[15px] leading-relaxed text-brand-gray-300">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {/* Step Number */}
                  <div className="relative z-10 flex h-16 w-16 items-center justify-center bg-brand-black">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-brand-red">
                      <step.icon size={24} className="text-brand-red" />
                    </div>
                  </div>

                  <div className="flex-1" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <CartDrawer />
      <AuthModal />
    </main>
  )
}
