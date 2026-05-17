'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { IconShieldCheck, IconTag, IconRuler, IconCheck, IconChevronDown } from '@tabler/icons-react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { CartDrawer } from '@/components/cart-drawer'
import { AuthModal } from '@/components/auth-modal'

const tiers = [
  {
    id: 'bronze',
    name: 'BRONZE',
    price: 79,
    valueRange: 'Worth €120–€200 retail resale',
    perks: [
      'Authentic DS or VNDS shoe in your size',
      'Random Nike, Adidas, Jordan, New Balance, Asics',
      'Standard branded packaging',
    ],
    popular: false,
  },
  {
    id: 'silver',
    name: 'SILVER',
    price: 149,
    valueRange: 'Worth €220–€400 retail resale',
    perks: [
      'All Bronze perks',
      'Eligible for Jordan and premium Nikes',
      'Priority fulfillment (ships first)',
      'Upgraded Storivia box packaging',
    ],
    popular: true,
  },
  {
    id: 'gold',
    name: 'GOLD',
    price: 299,
    valueRange: 'Worth €500–€900+ retail resale',
    perks: [
      'All Silver perks',
      'Eligible for limited and rare drops',
      'Possible collab or OG pairs',
      'Handwritten authenticity card',
      'Premium unboxing experience',
    ],
    popular: false,
  },
]

const sizes = [38, 39, 40, 41, 42, 43, 44, 45, 46, 47]

const pastReveals = [
  { image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&q=80', name: 'Nike Air Force 1 Low' },
  { image: 'https://images.unsplash.com/photo-1597045566677-8cf032ed6634?w=600&q=80', name: 'Air Jordan 1 Retro High' },
  { image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&q=80', name: 'Adidas Samba OG' },
  { image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?w=600&q=80', name: 'New Balance 550' },
  { image: 'https://images.unsplash.com/photo-1584735174914-6dfd1b6a9d9e?w=600&q=80', name: 'Asics Gel-Lyte III' },
  { image: 'https://images.unsplash.com/photo-1612902456551-333ac5afa26e?w=600&q=80', name: 'Nike Dunk Low' },
]

const faqs = [
  {
    question: 'What if it doesn\'t fit?',
    answer: 'We guarantee your size. You provide your EU size when ordering, and every shoe in the box will fit you. If there\'s any sizing issue, contact us within 7 days for a resolution.',
  },
  {
    question: 'Can I exchange?',
    answer: 'Mystery boxes are non-refundable and non-exchangeable as the excitement is in the surprise. However, if you receive a damaged or defective item, we\'ll make it right.',
  },
  {
    question: 'What brands are included?',
    answer: 'Bronze tier includes Nike, Adidas, Jordan, New Balance, and Asics. Silver tier adds access to premium Nikes and Jordans. Gold tier includes limited releases and possible collab pieces.',
  },
  {
    question: 'How is authenticity guaranteed?',
    answer: 'Every shoe that goes into a mystery box undergoes the same rigorous authentication process as our regular inventory. We physically inspect each pair and stake our reputation on it.',
  },
]

export default function MysteryBoxPage() {
  const [selectedTier, setSelectedTier] = useState<string | null>(null)
  const [selectedSize, setSelectedSize] = useState<number | null>(null)
  const [agreedToTerms, setAgreedToTerms] = useState(false)
  const [hoveredReveal, setHoveredReveal] = useState<number | null>(null)
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <main className="min-h-screen bg-brand-black">
      <Navbar />

      {/* Hero Section */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
        {/* Animated Question Mark Background */}
        <motion.span
          animate={{
            rotate: [0, 5, -5, 0],
            scale: [1, 1.02, 0.98, 1],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute font-display text-[300px] text-white/[0.06] md:text-[500px]"
        >
          ?
        </motion.span>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 px-5 text-center"
        >
          <h1 className="font-display text-7xl uppercase text-white md:text-[96px]">
            MYSTERY BOX
          </h1>
          <p className="mx-auto mt-6 max-w-lg font-sans text-xl text-brand-gray-300">
            Authenticated. Below resale. Completely unknown.
          </p>
          
          {/* Scroll Arrow */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="mt-12"
          >
            <svg
              className="mx-auto h-8 w-8 text-brand-red"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </motion.div>
        </motion.div>
      </section>

      {/* What You Get Section */}
      <section className="px-5 py-24 lg:px-12 lg:py-[100px]">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid gap-12 md:grid-cols-3 md:gap-8">
            {[
              {
                icon: IconShieldCheck,
                title: 'Guaranteed Authentic',
                description: 'Every shoe in every box is 100% authenticated. No fakes. Ever.',
              },
              {
                icon: IconTag,
                title: 'Below Resale Price',
                description: 'Every box value is below what you\'d pay on StockX or GOAT for the same shoe.',
              },
              {
                icon: IconRuler,
                title: 'Your Size, Always',
                description: 'You provide your EU size. Every shoe in the box fits you.',
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <item.icon size={48} className="mx-auto text-white" strokeWidth={1.5} />
                <h3 className="mt-6 font-display text-2xl uppercase text-white">{item.title}</h3>
                <p className="mt-3 font-sans text-[15px] leading-relaxed text-brand-gray-300">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Box Tiers Section */}
      <section className="px-5 py-24 lg:px-12 lg:py-[100px]">
        <div className="mx-auto max-w-[1440px]">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center font-display text-5xl uppercase text-white"
          >
            CHOOSE YOUR TIER
          </motion.h2>

          <div className="grid gap-6 lg:grid-cols-3">
            {tiers.map((tier, index) => (
              <motion.div
                key={tier.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative overflow-hidden rounded-xl border bg-brand-gray-900 p-8 ${
                  tier.popular ? 'border-brand-red' : 'border-brand-gray-700'
                }`}
              >
                {/* Popular Badge */}
                {tier.popular && (
                  <span className="absolute right-0 top-0 bg-brand-red px-4 py-1 font-sans text-xs font-medium uppercase text-white">
                    MOST POPULAR
                  </span>
                )}

                <h3 className="font-display text-3xl text-white">{tier.name}</h3>
                <p className="mt-2 font-sans text-[13px] text-brand-gray-500">{tier.valueRange}</p>

                <div className="mt-6 font-display text-5xl text-white">&euro;{tier.price}</div>

                <ul className="mt-8 space-y-3">
                  {tier.perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-3">
                      <IconCheck size={18} className="mt-0.5 shrink-0 text-brand-red" />
                      <span className="font-sans text-sm text-white">{perk}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => setSelectedTier(selectedTier === tier.id ? null : tier.id)}
                  className={`mt-8 h-12 w-full font-display text-base tracking-wider transition-colors ${
                    selectedTier === tier.id
                      ? 'bg-white text-brand-black'
                      : 'bg-brand-red text-white hover:bg-brand-red-dark'
                  }`}
                >
                  {selectedTier === tier.id ? 'SELECTED' : 'SELECT THIS TIER'}
                </button>

                {/* Size Selection Panel */}
                <AnimatePresence>
                  {selectedTier === tier.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-8 border-t border-brand-gray-700 pt-8">
                        <h4 className="font-display text-xl text-white">CHOOSE YOUR EU SIZE</h4>
                        
                        <div className="mt-4 grid grid-cols-5 gap-2">
                          {sizes.map((size) => (
                            <button
                              key={size}
                              onClick={() => setSelectedSize(size)}
                              className={`h-10 font-sans text-sm transition-colors ${
                                selectedSize === size
                                  ? 'bg-brand-red text-white'
                                  : 'border border-brand-gray-700 text-white hover:border-brand-red'
                              }`}
                            >
                              {size}
                            </button>
                          ))}
                        </div>

                        <label className="mt-6 flex items-start gap-3">
                          <input
                            type="checkbox"
                            checked={agreedToTerms}
                            onChange={(e) => setAgreedToTerms(e.target.checked)}
                            className="mt-1 h-4 w-4 accent-brand-red"
                          />
                          <span className="font-sans text-sm text-brand-gray-300">
                            I understand I will not be able to choose the specific shoe model or colorway
                          </span>
                        </label>

                        <button
                          disabled={!selectedSize || !agreedToTerms}
                          className="mt-6 h-12 w-full bg-brand-red font-display text-base tracking-wider text-white transition-colors hover:bg-brand-red-dark disabled:opacity-50"
                        >
                          ADD MYSTERY BOX TO CART
                        </button>

                        <p className="mt-4 font-sans text-xs text-brand-gray-500">
                          Mystery boxes are non-refundable. All shoes are authenticated before shipping. Ships within 3–5 business days.
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Past Reveals Section */}
      <section className="px-5 py-24 lg:px-12 lg:py-[100px]">
        <div className="mx-auto max-w-[1440px]">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center font-display text-5xl uppercase text-white"
          >
            PAST DROPS
          </motion.h2>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {pastReveals.map((reveal, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative aspect-square cursor-pointer overflow-hidden"
                onMouseEnter={() => setHoveredReveal(index)}
                onMouseLeave={() => setHoveredReveal(null)}
              >
                <Image
                  src={reveal.image}
                  alt={reveal.name}
                  fill
                  className={`object-cover transition-all duration-500 ${
                    hoveredReveal === index ? 'blur-0' : 'blur-xl'
                  }`}
                />
                
                {/* Caption */}
                <div
                  className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4 transition-opacity duration-300 ${
                    hoveredReveal === index ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <p className="font-sans text-sm text-white">
                    Past box included a <span className="font-semibold">{reveal.name}</span>
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <p className="mt-8 text-center font-sans text-base text-brand-gray-500">
            Past boxes have included: Nike Dunk Low, Air Jordan 1 Retro, Adidas Samba OG, New Balance 550, Asics Gel-Lyte III, and more.
          </p>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="px-5 py-24 lg:px-12 lg:py-[100px]">
        <div className="mx-auto max-w-3xl">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center font-display text-5xl uppercase text-white"
          >
            FAQ
          </motion.h2>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="border border-brand-gray-700"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="flex w-full items-center justify-between p-6 text-left"
                >
                  <span className="font-sans text-base font-medium text-white">{faq.question}</span>
                  <IconChevronDown
                    size={20}
                    className={`shrink-0 text-brand-gray-500 transition-transform ${
                      openFaq === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {openFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-brand-gray-700 p-6 font-sans text-[15px] leading-relaxed text-brand-gray-300">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <CartDrawer />
      <AuthModal />
    </main>
  )
}
