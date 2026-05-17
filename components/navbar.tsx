'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import {
  IconSearch,
  IconUser,
  IconHeart,
  IconShoppingBag,
  IconMenu2,
  IconX,
} from '@tabler/icons-react'
import { useCartStore, useAuthStore, useWishlistStore } from '@/lib/store'

const navLinks = [
  { href: '/shop', label: 'Shop' },
  { href: '/new-arrivals', label: 'New Arrivals' },
  { href: '/limited', label: 'Limited' },
  { href: '/mystery-box', label: 'Mystery Box' },
  { href: '/about', label: 'About' },
]

export function Navbar() {
  const pathname = usePathname()
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  
  const cartItems = useCartStore((state) => state.totalItems())
  const setCartOpen = useCartStore((state) => state.setIsOpen)
  const setAuthModalOpen = useAuthStore((state) => state.setAuthModalOpen)
  const wishlistItems = useWishlistStore((state) => state.items.length)

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchQuery)}`
    }
  }

  return (
    <header className="sticky top-0 z-50 h-16 bg-brand-black">
      <nav className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-5 lg:px-12">
        {/* Left: Logo */}
        <Link href="/" className="group relative">
          <span className="font-display text-[28px] tracking-[0.1em] text-white">
            STORIVIA
          </span>
          <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-brand-red transition-all duration-300 group-hover:w-full" />
        </Link>

        {/* Center: Nav Links (Desktop) */}
        <div className="hidden items-center gap-8 lg:flex">
          <AnimatePresence mode="wait">
            {!isSearchOpen ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-8"
              >
                {navLinks.map((link) => {
                  const isActive = pathname === link.href
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="group relative font-sans text-sm font-medium uppercase tracking-[0.08em] text-brand-gray-300 transition-colors hover:text-white"
                    >
                      <span className={isActive ? 'text-white' : ''}>
                        {link.label}
                      </span>
                      <span
                        className={`absolute -bottom-1 left-0 h-[2px] bg-brand-red transition-all duration-300 ${
                          isActive ? 'w-full' : 'w-0 group-hover:w-full'
                        }`}
                      />
                    </Link>
                  )
                })}
              </motion.div>
            ) : (
              <motion.form
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 400 }}
                exit={{ opacity: 0, width: 0 }}
                onSubmit={handleSearch}
                className="overflow-hidden"
              >
                <input
                  type="text"
                  placeholder="Search shoes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="h-10 w-full border border-brand-gray-700 bg-transparent px-4 font-sans text-sm text-white placeholder:text-brand-gray-500 focus:border-brand-red focus:outline-none"
                  autoFocus
                />
              </motion.form>
            )}
          </AnimatePresence>
        </div>

        {/* Right: Icons */}
        <div className="flex items-center gap-4">
          {/* Search Toggle */}
          <button
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            className="hidden text-white transition-transform duration-200 hover:scale-[1.15] lg:block"
            aria-label={isSearchOpen ? 'Close search' : 'Open search'}
          >
            {isSearchOpen ? <IconX size={22} /> : <IconSearch size={22} />}
          </button>

          {/* User */}
          <button
            onClick={() => setAuthModalOpen(true)}
            className="text-white transition-transform duration-200 hover:scale-[1.15]"
            aria-label="Account"
          >
            <IconUser size={22} />
          </button>

          {/* Wishlist */}
          <Link
            href="/wishlist"
            className="relative text-white transition-transform duration-200 hover:scale-[1.15]"
            aria-label="Wishlist"
          >
            <IconHeart size={22} />
            {wishlistItems > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center bg-brand-red font-sans text-[10px] font-semibold text-white">
                {wishlistItems}
              </span>
            )}
          </Link>

          {/* Cart */}
          <button
            onClick={() => setCartOpen(true)}
            className="relative text-white transition-transform duration-200 hover:scale-[1.15]"
            aria-label="Cart"
          >
            <IconShoppingBag size={22} />
            {cartItems > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center bg-brand-red font-sans text-[10px] font-semibold text-white"
              >
                {cartItems}
              </motion.span>
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="text-white lg:hidden"
            aria-label="Open menu"
          >
            <IconMenu2 size={24} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-brand-black lg:hidden"
          >
            <div className="flex h-16 items-center justify-between px-5">
              <span className="font-display text-[28px] tracking-[0.1em] text-white">
                STORIVIA
              </span>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-white"
                aria-label="Close menu"
              >
                <IconX size={24} />
              </button>
            </div>

            <div className="flex flex-col items-center gap-8 pt-20">
              {/* Mobile Search */}
              <form onSubmit={handleSearch} className="w-full px-8">
                <input
                  type="text"
                  placeholder="Search shoes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="h-12 w-full border border-brand-gray-700 bg-transparent px-4 font-sans text-base text-white placeholder:text-brand-gray-500 focus:border-brand-red focus:outline-none"
                />
              </form>

              {navLinks.map((link, index) => {
                const isActive = pathname === link.href
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`font-display text-4xl uppercase tracking-wider ${
                        isActive ? 'text-brand-red' : 'text-white'
                      }`}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
