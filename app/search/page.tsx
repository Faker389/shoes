'use client'

import { useState, useMemo, use } from 'react'
import { motion } from 'framer-motion'
import { IconSearch } from '@tabler/icons-react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { CartDrawer } from '@/components/cart-drawer'
import { AuthModal } from '@/components/auth-modal'
import { ProductCard } from '@/components/product-card'
import { products } from '@/lib/products'

interface SearchPageProps {
  searchParams: Promise<{ q?: string }>
}

export default function SearchPage({ searchParams }: SearchPageProps) {
  const { q: initialQuery } = use(searchParams)
  const [query, setQuery] = useState(initialQuery || '')

  const results = useMemo(() => {
    if (!query.trim()) return []
    
    const searchTerm = query.toLowerCase()
    return products.filter(
      p =>
        p.name.toLowerCase().includes(searchTerm) ||
        p.brand.toLowerCase().includes(searchTerm) ||
        p.colorway.toLowerCase().includes(searchTerm) ||
        p.description.toLowerCase().includes(searchTerm)
    )
  }, [query])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Update URL without full page reload
    window.history.replaceState(null, '', `/search?q=${encodeURIComponent(query)}`)
  }

  return (
    <main className="min-h-screen bg-brand-black">
      <Navbar />

      <div className="mx-auto max-w-[1440px] px-5 py-12 lg:px-12">
        {/* Search Form */}
        <form onSubmit={handleSubmit} className="mx-auto max-w-2xl">
          <div className="relative">
            <IconSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-gray-500" size={24} />
            <input
              type="text"
              placeholder="Search shoes..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="h-14 w-full border border-brand-gray-700 bg-transparent pl-14 pr-4 font-sans text-lg text-white placeholder:text-brand-gray-500 focus:border-brand-red focus:outline-none"
              autoFocus
            />
          </div>
        </form>

        {/* Results */}
        <div className="mt-12">
          {query.trim() ? (
            <>
              <p className="mb-8 text-center font-sans text-sm text-brand-gray-500">
                {results.length} {results.length === 1 ? 'result' : 'results'} for &ldquo;{query}&rdquo;
              </p>

              {results.length > 0 ? (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {results.map((product, index) => (
                    <ProductCard key={product.id} product={product} index={index} variant="dark" />
                  ))}
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="py-20 text-center"
                >
                  <p className="font-sans text-lg text-brand-gray-500">No products found</p>
                  <p className="mt-2 font-sans text-sm text-brand-gray-700">
                    Try searching for a brand, shoe name, or colorway
                  </p>
                </motion.div>
              )}
            </>
          ) : (
            <div className="py-20 text-center">
              <p className="font-sans text-lg text-brand-gray-500">
                Start typing to search our collection
              </p>
            </div>
          )}
        </div>
      </div>

      <Footer />
      <CartDrawer />
      <AuthModal />
    </main>
  )
}
