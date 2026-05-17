'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { upcomingProduct } from '@/lib/products'

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
}

function calculateTimeLeft(dropDate: string): TimeLeft {
  const difference = new Date(dropDate).getTime() - new Date().getTime()
  
  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 }
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / 1000 / 60) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  }
}

export function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 })
  const [email, setEmail] = useState('')
  const [isSubscribed, setIsSubscribed] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(upcomingProduct.dropDate!))
    }, 1000)

    // Initial calculation
    setTimeLeft(calculateTimeLeft(upcomingProduct.dropDate!))

    return () => clearInterval(timer)
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setIsSubscribed(true)
      setEmail('')
    }
  }

  const pad = (num: number) => num.toString().padStart(2, '0')

  return (
    <section className="bg-brand-black px-5 py-24 lg:px-12 lg:py-[120px]">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-12 lg:flex-row lg:items-center lg:gap-16">
        {/* Image Side */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative lg:w-[45%]"
        >
          <div className="relative aspect-square -rotate-2 transform">
            {/* Red shadow effect */}
            <div className="absolute inset-0 translate-x-4 translate-y-4 bg-brand-red/20" />
            
            {/* Main image */}
            <div className="relative h-full w-full overflow-hidden bg-brand-gray-900">
              <Image
                src={upcomingProduct.images[0]}
                alt={upcomingProduct.name}
                fill
                className="object-cover"
              />
              
              {/* Classified stamp */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span
                  className="rotate-[-30deg] transform font-display text-6xl uppercase tracking-widest text-brand-red/40 md:text-8xl"
                  style={{ textShadow: '0 0 20px rgba(232, 39, 42, 0.3)' }}
                >
                  CLASSIFIED
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Content Side */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:w-[55%]"
        >
          {/* Overline */}
          <span className="mb-4 block font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-brand-red">
            DROPPING SOON
          </span>

          {/* Product Name */}
          <h2 className="font-display text-5xl uppercase text-white md:text-[64px]">
            {upcomingProduct.name}
          </h2>
          <p className="mt-2 font-sans text-lg text-brand-gray-500">{upcomingProduct.colorway}</p>

          {/* Description */}
          <p className="mt-4 max-w-lg font-sans text-base leading-relaxed text-brand-gray-300">
            Only {upcomingProduct.limitedCount} pairs available. Authenticated and priced below the resale market the day it drops.
          </p>

          {/* Countdown */}
          <div className="mt-8 flex gap-6">
            {[
              { value: timeLeft.days, label: 'DAYS' },
              { value: timeLeft.hours, label: 'HRS' },
              { value: timeLeft.minutes, label: 'MIN' },
              { value: timeLeft.seconds, label: 'SEC' },
            ].map((item, index) => (
              <div key={item.label} className="text-center">
                <div className="font-display text-5xl text-white md:text-7xl">
                  {pad(item.value)}
                </div>
                <div className="mt-1 font-sans text-[11px] uppercase tracking-wider text-brand-gray-500">
                  {item.label}
                </div>
                {index < 3 && (
                  <span className="absolute mt-[-60px] ml-[70px] hidden font-display text-5xl text-white md:inline">:</span>
                )}
              </div>
            ))}
          </div>

          {/* Notify Form */}
          <form onSubmit={handleSubmit} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-12 flex-1 border border-white bg-transparent px-4 font-sans text-sm text-white placeholder:text-brand-gray-500 focus:border-brand-red focus:outline-none"
              required
            />
            <button
              type="submit"
              className="h-12 bg-brand-red px-8 font-display text-base tracking-wider text-white transition-colors hover:bg-brand-red-dark"
            >
              {isSubscribed ? 'SUBSCRIBED!' : 'NOTIFY ME'}
            </button>
          </form>

          <p className="mt-3 font-sans text-xs text-brand-gray-500">
            Be first in line. No spam. Unsubscribe anytime.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
