'use client'

import { useState } from 'react'
import Link from 'next/link'
import { IconBrandInstagram, IconBrandTiktok, IconBrandX } from '@tabler/icons-react'

const shopLinks = [
  { href: '/shop', label: 'All Shoes' },
  { href: '/new-arrivals', label: 'New Arrivals' },
  { href: '/limited', label: 'Limited Edition' },
  { href: '/mystery-box', label: 'Mystery Box' },
]

const companyLinks = [
  { href: '/about', label: 'About Us' },
  { href: '/how-it-works', label: 'How It Works' },
  { href: '/authenticity', label: 'Authenticity Guarantee' },
  { href: '/sell', label: 'Sell to Us' },
]

export function Footer() {
  const [email, setEmail] = useState('')
  const [isSubscribed, setIsSubscribed] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setIsSubscribed(true)
      setEmail('')
      setTimeout(() => setIsSubscribed(false), 3000)
    }
  }

  return (
    <footer className="border-t border-brand-gray-700 bg-brand-black">
      <div className="mx-auto max-w-[1440px] px-5 py-16 lg:px-12 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand */}
          <div className="space-y-6">
            <Link href="/" className="inline-block">
              <span className="font-display text-[32px] tracking-[0.1em] text-white">
                STORIVIA
              </span>
            </Link>
            <p className="font-sans text-sm leading-relaxed text-brand-gray-300">
              Own the story. Skip the hype tax.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white transition-colors hover:text-brand-red"
                aria-label="Instagram"
              >
                <IconBrandInstagram size={20} />
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white transition-colors hover:text-brand-red"
                aria-label="TikTok"
              >
                <IconBrandTiktok size={20} />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white transition-colors hover:text-brand-red"
                aria-label="X (Twitter)"
              >
                <IconBrandX size={20} />
              </a>
            </div>
          </div>

          {/* Column 2: Shop */}
          <div>
            <h3 className="mb-6 font-display text-lg tracking-wider text-white">
              SHOP
            </h3>
            <ul className="space-y-3">
              {shopLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-sans text-sm text-brand-gray-300 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Company */}
          <div>
            <h3 className="mb-6 font-display text-lg tracking-wider text-white">
              COMPANY
            </h3>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-sans text-sm text-brand-gray-300 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div>
            <h3 className="mb-6 font-display text-2xl tracking-wider text-white">
              Stay in the loop.
            </h3>
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-12 w-full border border-white bg-transparent px-4 font-sans text-sm text-white placeholder:text-brand-gray-500 focus:border-brand-red focus:outline-none"
                required
              />
              <button
                type="submit"
                className="h-12 w-full bg-brand-red font-display text-base tracking-wider text-white transition-colors hover:bg-brand-red-dark"
              >
                {isSubscribed ? 'SUBSCRIBED!' : 'JOIN'}
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 border-t border-brand-gray-700 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="font-sans text-xs text-brand-gray-500">
              &copy; {new Date().getFullYear()} Storivia. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link
                href="/privacy"
                className="font-sans text-xs text-brand-gray-500 transition-colors hover:text-white"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="font-sans text-xs text-brand-gray-500 transition-colors hover:text-white"
              >
                Terms of Service
              </Link>
              <Link
                href="/authenticity"
                className="font-sans text-xs text-brand-gray-500 transition-colors hover:text-white"
              >
                Authenticity Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
