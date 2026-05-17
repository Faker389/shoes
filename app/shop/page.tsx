'use client'

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { IconFilter, IconX, IconChevronDown } from '@tabler/icons-react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { CartDrawer } from '@/components/cart-drawer'
import { AuthModal } from '@/components/auth-modal'
import { ProductCard } from '@/components/product-card'
import { products, type Product, type Condition } from '@/lib/products'

const brands = ['Nike', 'Jordan', 'Adidas', 'New Balance', 'Asics']
const sizes = [38, 39, 40, 41, 42, 43, 44, 45, 46, 47]
const conditions: Condition[] = ['DS', 'VNDS', 'Used']
const colors = [
  { name: 'White', value: '#FFFFFF' },
  { name: 'Black', value: '#000000' },
  { name: 'Red', value: '#E8272A' },
  { name: 'Blue', value: '#2563EB' },
  { name: 'Green', value: '#16A34A' },
  { name: 'Grey', value: '#6B7280' },
]
const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'newest', label: 'Newest' },
  { value: 'discount', label: 'Biggest Discount' },
]

interface Filters {
  brands: string[]
  sizes: number[]
  conditions: Condition[]
  priceRange: [number, number]
  colors: string[]
}

export interface ShopLayoutProps {
  title: string
  subtitle?: string
  initialProducts: Product[]
  filterFn?: (products: Product[]) => Product[]
}

export function ShopLayout({ title, subtitle, initialProducts, filterFn }: ShopLayoutProps) {
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false)
  const [sortBy, setSortBy] = useState('featured')
  const [displayCount, setDisplayCount] = useState(12)
  const [openAccordions, setOpenAccordions] = useState<string[]>(['brand', 'size'])
  const [filters, setFilters] = useState<Filters>({
    brands: [],
    sizes: [],
    conditions: [],
    priceRange: [0, 2000],
    colors: [],
  })

  const toggleAccordion = (key: string) => {
    setOpenAccordions(prev =>
      prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]
    )
  }

  const toggleBrand = (brand: string) => {
    setFilters(prev => ({
      ...prev,
      brands: prev.brands.includes(brand)
        ? prev.brands.filter(b => b !== brand)
        : [...prev.brands, brand],
    }))
  }

  const toggleSize = (size: number) => {
    setFilters(prev => ({
      ...prev,
      sizes: prev.sizes.includes(size)
        ? prev.sizes.filter(s => s !== size)
        : [...prev.sizes, size],
    }))
  }

  const toggleCondition = (condition: Condition) => {
    setFilters(prev => ({
      ...prev,
      conditions: prev.conditions.includes(condition)
        ? prev.conditions.filter(c => c !== condition)
        : [...prev.conditions, condition],
    }))
  }

  const clearFilters = () => {
    setFilters({
      brands: [],
      sizes: [],
      conditions: [],
      priceRange: [0, 2000],
      colors: [],
    })
  }

  const hasActiveFilters =
    filters.brands.length > 0 ||
    filters.sizes.length > 0 ||
    filters.conditions.length > 0 ||
    filters.priceRange[0] > 0 ||
    filters.priceRange[1] < 2000

  const filteredProducts = useMemo(() => {
    let result = filterFn ? filterFn(initialProducts) : initialProducts

    // Brand filter
    if (filters.brands.length > 0) {
      result = result.filter(p => filters.brands.includes(p.brand))
    }

    // Size filter
    if (filters.sizes.length > 0) {
      result = result.filter(p =>
        p.sizes.some(s => filters.sizes.includes(s.eu) && s.inStock)
      )
    }

    // Condition filter
    if (filters.conditions.length > 0) {
      result = result.filter(p => filters.conditions.includes(p.condition))
    }

    // Price filter
    result = result.filter(
      p => p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]
    )

    // Sorting
    switch (sortBy) {
      case 'price-asc':
        result = [...result].sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        result = [...result].sort((a, b) => b.price - a.price)
        break
      case 'newest':
        result = [...result].sort((a, b) => b.releaseYear - a.releaseYear)
        break
      case 'discount':
        result = [...result].sort((a, b) => b.savingsPercent - a.savingsPercent)
        break
    }

    return result
  }, [initialProducts, filterFn, filters, sortBy])

  const displayedProducts = filteredProducts.slice(0, displayCount)

  const FilterAccordion = ({ id, title: accordionTitle, children }: { id: string; title: string; children: React.ReactNode }) => (
    <div className="border-b border-brand-gray-700 py-4">
      <button
        onClick={() => toggleAccordion(id)}
        className="flex w-full items-center justify-between font-sans text-sm font-medium uppercase tracking-wider text-white"
      >
        {accordionTitle}
        <IconChevronDown
          size={18}
          className={`transition-transform ${openAccordions.includes(id) ? 'rotate-180' : ''}`}
        />
      </button>
      <AnimatePresence>
        {openAccordions.includes(id) && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="pt-4">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )

  const FilterSidebar = ({ mobile = false }: { mobile?: boolean }) => (
    <div className={mobile ? 'p-6' : ''}>
      {/* Clear Filters */}
      {hasActiveFilters && (
        <button
          onClick={clearFilters}
          className="mb-4 font-sans text-sm text-brand-red hover:underline"
        >
          CLEAR ALL FILTERS
        </button>
      )}

      <p className="mb-4 font-sans text-sm text-brand-gray-500">
        Showing {displayedProducts.length} of {filteredProducts.length} shoes
      </p>

      {/* Brand Filter */}
      <FilterAccordion id="brand" title="Brand">
        <div className="space-y-2">
          {brands.map(brand => (
            <label key={brand} className="flex cursor-pointer items-center gap-3">
              <input
                type="checkbox"
                checked={filters.brands.includes(brand)}
                onChange={() => toggleBrand(brand)}
                className="h-4 w-4 accent-brand-red"
              />
              <span className="font-sans text-sm text-brand-gray-300">{brand}</span>
            </label>
          ))}
        </div>
      </FilterAccordion>

      {/* Size Filter */}
      <FilterAccordion id="size" title="Size (EU)">
        <div className="grid grid-cols-5 gap-2">
          {sizes.map(size => (
            <button
              key={size}
              onClick={() => toggleSize(size)}
              className={`h-10 font-sans text-sm transition-colors ${
                filters.sizes.includes(size)
                  ? 'bg-brand-red text-white'
                  : 'border border-brand-gray-700 text-white hover:border-brand-red'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </FilterAccordion>

      {/* Condition Filter */}
      <FilterAccordion id="condition" title="Condition">
        <div className="space-y-2">
          {conditions.map(condition => (
            <label key={condition} className="flex cursor-pointer items-center gap-3">
              <input
                type="checkbox"
                checked={filters.conditions.includes(condition)}
                onChange={() => toggleCondition(condition)}
                className="h-4 w-4 accent-brand-red"
              />
              <span className="font-sans text-sm text-brand-gray-300">{condition}</span>
            </label>
          ))}
        </div>
      </FilterAccordion>

      {/* Price Filter */}
      <FilterAccordion id="price" title="Price Range">
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <input
              type="number"
              value={filters.priceRange[0]}
              onChange={(e) =>
                setFilters(prev => ({
                  ...prev,
                  priceRange: [Number(e.target.value), prev.priceRange[1]],
                }))
              }
              className="h-10 w-full border border-brand-gray-700 bg-transparent px-3 font-sans text-sm text-white"
              min={0}
              max={filters.priceRange[1]}
            />
            <span className="text-brand-gray-500">-</span>
            <input
              type="number"
              value={filters.priceRange[1]}
              onChange={(e) =>
                setFilters(prev => ({
                  ...prev,
                  priceRange: [prev.priceRange[0], Number(e.target.value)],
                }))
              }
              className="h-10 w-full border border-brand-gray-700 bg-transparent px-3 font-sans text-sm text-white"
              min={filters.priceRange[0]}
              max={2000}
            />
          </div>
          <input
            type="range"
            min={0}
            max={2000}
            value={filters.priceRange[1]}
            onChange={(e) =>
              setFilters(prev => ({
                ...prev,
                priceRange: [prev.priceRange[0], Number(e.target.value)],
              }))
            }
            className="w-full accent-brand-red"
          />
        </div>
      </FilterAccordion>

      {/* Color Filter */}
      <FilterAccordion id="color" title="Color">
        <div className="flex flex-wrap gap-3">
          {colors.map(color => (
            <button
              key={color.name}
              onClick={() =>
                setFilters(prev => ({
                  ...prev,
                  colors: prev.colors.includes(color.name)
                    ? prev.colors.filter(c => c !== color.name)
                    : [...prev.colors, color.name],
                }))
              }
              className={`relative h-8 w-8 rounded-full border-2 ${
                filters.colors.includes(color.name)
                  ? 'border-brand-red'
                  : 'border-transparent'
              }`}
              style={{ backgroundColor: color.value }}
              title={color.name}
            />
          ))}
        </div>
      </FilterAccordion>
    </div>
  )

  return (
    <main className="min-h-screen bg-brand-black">
      <Navbar />

      {/* Page Header */}
      <div className="flex h-20 items-center justify-center bg-brand-black">
        <div className="text-center">
          <h1 className="font-display text-5xl uppercase text-white">{title}</h1>
          {subtitle && (
            <p className="mt-1 font-sans text-sm text-brand-gray-500">{subtitle}</p>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-[1440px] px-5 py-8 lg:px-12">
        <div className="flex gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden w-[280px] shrink-0 lg:block">
            <div className="sticky top-24">
              <FilterSidebar />
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            {/* Sort Bar */}
            <div className="mb-6 flex items-center justify-between">
              {/* Mobile Filter Toggle */}
              <button
                onClick={() => setIsMobileFilterOpen(true)}
                className="flex items-center gap-2 font-sans text-sm text-white lg:hidden"
              >
                <IconFilter size={18} />
                FILTERS
              </button>

              {/* Sort Dropdown */}
              <div className="ml-auto flex items-center gap-2">
                <span className="font-sans text-sm text-brand-gray-500">Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="border border-brand-gray-700 bg-transparent px-3 py-2 font-sans text-sm text-white focus:border-brand-red focus:outline-none"
                >
                  {sortOptions.map(option => (
                    <option key={option.value} value={option.value} className="bg-brand-black">
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Products */}
            {displayedProducts.length > 0 ? (
              <>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {displayedProducts.map((product, index) => (
                    <ProductCard key={product.id} product={product} index={index} variant="dark" />
                  ))}
                </div>

                {/* Load More */}
                {displayCount < filteredProducts.length && (
                  <div className="mt-12 text-center">
                    <button
                      onClick={() => setDisplayCount(prev => prev + 12)}
                      className="border border-white px-8 py-3 font-display text-base tracking-wider text-white transition-colors hover:bg-white hover:text-brand-black"
                    >
                      LOAD MORE
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="py-20 text-center">
                <p className="font-sans text-lg text-brand-gray-500">No products match your filters</p>
                <button
                  onClick={clearFilters}
                  className="mt-4 font-sans text-sm text-brand-red hover:underline"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {isMobileFilterOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileFilterOpen(false)}
              className="fixed inset-0 z-50 bg-black/60 lg:hidden"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed bottom-0 left-0 top-0 z-50 w-full max-w-sm overflow-y-auto bg-brand-black lg:hidden"
            >
              <div className="flex items-center justify-between border-b border-brand-gray-700 p-6">
                <h2 className="font-display text-xl text-white">FILTERS</h2>
                <button
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="text-white"
                  aria-label="Close filters"
                >
                  <IconX size={24} />
                </button>
              </div>
              <FilterSidebar mobile />
              <div className="sticky bottom-0 border-t border-brand-gray-700 bg-brand-black p-6">
                <button
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="h-12 w-full bg-brand-red font-display text-base tracking-wider text-white"
                >
                  APPLY FILTERS ({filteredProducts.length} results)
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <Footer />
      <CartDrawer />
      <AuthModal />
    </main>
  )
}

// Shop Page
export default function ShopPage() {
  return (
    <ShopLayout
      title="ALL SHOES"
      subtitle={`${products.length} products`}
      initialProducts={products}
    />
  )
}
