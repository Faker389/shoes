'use client'

import { useState, use } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import {
  IconChevronDown,
  IconHeart,
  IconHeartFilled,
  IconInfoCircle,
  IconX,
  IconChevronLeft,
  IconChevronRight,
} from '@tabler/icons-react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { CartDrawer } from '@/components/cart-drawer'
import { AuthModal } from '@/components/auth-modal'
import { ProductCard } from '@/components/product-card'
import { getProductBySlug, products } from '@/lib/products'
import { useCartStore, useWishlistStore } from '@/lib/store'

interface ProductPageProps {
  params: Promise<{ slug: string }>
}

export default function ProductPage({ params }: ProductPageProps) {
  const { slug } = use(params)
  const product = getProductBySlug(slug)

  if (!product) {
    notFound()
  }

  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedSize, setSelectedSize] = useState<number | null>(null)
  const [isLightboxOpen, setIsLightboxOpen] = useState(false)
  const [openAccordion, setOpenAccordion] = useState<string | null>('description')
  const [showSizeGuide, setShowSizeGuide] = useState(false)
  const [isAddingToCart, setIsAddingToCart] = useState(false)

  const addToCart = useCartStore((state) => state.addItem)
  const { addItem: addToWishlist, removeItem: removeFromWishlist, isInWishlist } = useWishlistStore()
  const inWishlist = isInWishlist(product.id)

  const availableSizes = product.sizes.filter(s => s.inStock)
  const lowStock = availableSizes.length > 0 && availableSizes.length <= 5

  const handleAddToCart = async () => {
    if (!selectedSize) return
    setIsAddingToCart(true)
    // Simulate loading
    await new Promise(resolve => setTimeout(resolve, 500))
    addToCart(product, selectedSize)
    setIsAddingToCart(false)
  }

  const handleWishlistToggle = () => {
    if (inWishlist) {
      removeFromWishlist(product.id)
    } else {
      addToWishlist(product)
    }
  }

  const relatedProducts = products
    .filter(p => p.id !== product.id && p.brand === product.brand)
    .slice(0, 4)

  const Accordion = ({ id, title, children }: { id: string; title: string; children: React.ReactNode }) => (
    <div className="border-b border-brand-gray-300">
      <button
        onClick={() => setOpenAccordion(openAccordion === id ? null : id)}
        className="flex w-full items-center justify-between py-4 font-sans text-sm font-medium uppercase tracking-wider text-brand-black"
      >
        {title}
        <IconChevronDown
          size={18}
          className={`transition-transform ${openAccordion === id ? 'rotate-180' : ''}`}
        />
      </button>
      <AnimatePresence>
        {openAccordion === id && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="pb-4 font-sans text-[15px] leading-relaxed text-brand-gray-700">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )

  return (
    <main className="min-h-screen bg-brand-white">
      <Navbar />

      <div className="mx-auto max-w-[1440px] px-5 py-8 lg:px-12 lg:py-12">
        {/* Breadcrumb */}
        <nav className="mb-6 font-sans text-[13px] text-brand-gray-500">
          <Link href="/shop" className="hover:text-brand-black">Shop</Link>
          <span className="mx-2">&gt;</span>
          <Link href={`/shop?brand=${product.brand}`} className="hover:text-brand-black">{product.brand}</Link>
          <span className="mx-2">&gt;</span>
          <span className="text-brand-black">{product.name}</span>
        </nav>

        <div className="flex flex-col gap-12 lg:flex-row">
          {/* Images - Left Side */}
          <div className="lg:w-[52%]">
            <div className="sticky top-24">
              {/* Main Image */}
              <div
                className="relative aspect-[4/5] cursor-zoom-in overflow-hidden bg-brand-gray-100"
                onClick={() => setIsLightboxOpen(true)}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedImage}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={product.images[selectedImage]}
                      alt={`${product.brand} ${product.name} - Image ${selectedImage + 1}`}
                      fill
                      className="object-cover"
                      priority
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Condition Badge */}
                <span className="absolute bottom-4 left-4 bg-white px-3 py-1 font-sans text-[11px] font-medium uppercase text-brand-black">
                  {product.condition}
                </span>
              </div>

              {/* Thumbnails */}
              <div className="mt-4 flex gap-3 overflow-x-auto">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`relative h-[100px] w-20 shrink-0 overflow-hidden ${
                      selectedImage === index ? 'ring-2 ring-brand-red ring-offset-2' : ''
                    }`}
                  >
                    <Image
                      src={image}
                      alt={`Thumbnail ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Product Info - Right Side */}
          <div className="lg:w-[48%]">
            {/* Brand */}
            <p className="font-sans text-xs uppercase tracking-[0.2em] text-brand-gray-500">
              {product.brand}
            </p>

            {/* Name */}
            <h1 className="mt-1 font-display text-5xl text-brand-black">{product.name}</h1>

            {/* Colorway */}
            <p className="mt-1 font-sans text-sm text-brand-gray-500">{product.colorway}</p>

            {/* Price Block */}
            <div className="mt-6">
              <div className="flex items-center gap-4">
                <span className="font-sans text-3xl font-semibold text-brand-black">
                  &euro;{product.price}
                </span>
                <span className="font-sans text-sm text-brand-gray-500 line-through">
                  Resale avg: &euro;{product.resaleAvgPrice}
                </span>
              </div>
              <span className="mt-2 inline-block bg-brand-red px-3 py-1 font-sans text-[13px] font-semibold text-white">
                You save: &euro;{product.savingsAmount}
              </span>
            </div>

            {/* Condition */}
            <div className="mt-6 flex items-center gap-2">
              <span className="font-sans text-sm text-brand-black">
                Condition: <span className="font-medium">{product.condition}</span>
                {product.condition === 'DS' && ' (Deadstock / Brand New)'}
                {product.condition === 'VNDS' && ' (Very Near Deadstock)'}
                {product.condition === 'Used' && ' (Pre-owned)'}
              </span>
              <button className="text-brand-gray-500 hover:text-brand-black">
                <IconInfoCircle size={16} />
              </button>
            </div>

            {/* Stock Indicator */}
            {lowStock && (
              <p className="mt-4 font-sans text-[13px] text-brand-red">
                Only {availableSizes.length} pairs left at this size
              </p>
            )}

            {/* Size Selector */}
            <div className="mt-6">
              <div className="flex items-center justify-between">
                <span className="font-sans text-sm font-medium uppercase tracking-wider text-brand-black">
                  EU Size
                </span>
                <button
                  onClick={() => setShowSizeGuide(true)}
                  className="font-sans text-[13px] text-brand-red hover:underline"
                >
                  SIZE GUIDE
                </button>
              </div>

              <div className="mt-3 grid grid-cols-5 gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size.eu}
                    onClick={() => size.inStock && setSelectedSize(size.eu)}
                    disabled={!size.inStock}
                    className={`h-12 font-sans text-sm transition-colors ${
                      !size.inStock
                        ? 'bg-brand-gray-100 text-brand-gray-400 line-through cursor-not-allowed'
                        : selectedSize === size.eu
                        ? 'bg-brand-red text-white'
                        : 'border border-brand-gray-300 text-brand-black hover:border-brand-red'
                    }`}
                  >
                    {size.eu}
                  </button>
                ))}
              </div>
            </div>

            {/* Add to Cart */}
            <button
              onClick={handleAddToCart}
              disabled={!selectedSize || isAddingToCart}
              className="mt-6 flex h-14 w-full items-center justify-center bg-brand-red font-display text-xl tracking-wider text-white transition-colors hover:bg-brand-red-dark disabled:opacity-50"
            >
              {isAddingToCart ? (
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
              ) : selectedSize ? (
                'ADD TO CART'
              ) : (
                'SELECT A SIZE'
              )}
            </button>

            {/* Add to Wishlist */}
            <button
              onClick={handleWishlistToggle}
              className="mt-3 flex w-full items-center justify-center gap-2 font-sans text-sm text-brand-gray-500 transition-colors hover:text-brand-red"
            >
              {inWishlist ? (
                <>
                  <IconHeartFilled size={18} className="text-brand-red" />
                  <span className="text-brand-red">ADDED TO WISHLIST</span>
                </>
              ) : (
                <>
                  <IconHeart size={18} />
                  <span>ADD TO WISHLIST</span>
                </>
              )}
            </button>

            {/* Trust Row */}
            <div className="mt-6 flex flex-wrap gap-3">
              {['Authenticated', 'Below Resale Price', 'Free Returns'].map((item) => (
                <span
                  key={item}
                  className="border border-brand-gray-300 px-3 py-1 font-sans text-xs text-brand-gray-500"
                >
                  &#10003; {item}
                </span>
              ))}
            </div>

            {/* Accordions */}
            <div className="mt-8">
              <Accordion id="description" title="Description">
                {product.description}
              </Accordion>
              <Accordion id="details" title="Details & Materials">
                <p><strong>Materials:</strong> {product.materials}</p>
                <p className="mt-2"><strong>Release Year:</strong> {product.releaseYear}</p>
                <p className="mt-2"><strong>SKU:</strong> {product.slug.toUpperCase()}</p>
              </Accordion>
              <Accordion id="condition" title="Condition Notes">
                {product.conditionNotes}
              </Accordion>
              <Accordion id="shipping" title="Shipping & Returns">
                Ships in 2 business days. Free returns within 30 days. All items are carefully packaged to ensure they arrive in perfect condition.
              </Accordion>
              <Accordion id="authenticity" title="Authenticity Guarantee">
                Every shoe is physically inspected by our team. We stake our reputation on it. If we ever have any doubts, the shoe is rejected. No exceptions.
              </Accordion>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-20">
            <h2 className="mb-8 font-display text-3xl uppercase text-brand-black">
              YOU MIGHT ALSO LIKE
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((relatedProduct, index) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} index={index} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90"
            onClick={() => setIsLightboxOpen(false)}
          >
            <button
              onClick={() => setIsLightboxOpen(false)}
              className="absolute right-6 top-6 text-white"
              aria-label="Close lightbox"
            >
              <IconX size={32} />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation()
                setSelectedImage(prev => (prev > 0 ? prev - 1 : product.images.length - 1))
              }}
              className="absolute left-6 text-white"
              aria-label="Previous image"
            >
              <IconChevronLeft size={48} />
            </button>

            <div className="relative h-[80vh] w-[80vw]">
              <Image
                src={product.images[selectedImage]}
                alt={`${product.brand} ${product.name}`}
                fill
                className="object-contain"
              />
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation()
                setSelectedImage(prev => (prev < product.images.length - 1 ? prev + 1 : 0))
              }}
              className="absolute right-6 text-white"
              aria-label="Next image"
            >
              <IconChevronRight size={48} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Size Guide Modal */}
      <AnimatePresence>
        {showSizeGuide && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
            onClick={() => setShowSizeGuide(false)}
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[80vh] w-full max-w-md overflow-auto bg-white p-8"
            >
              <div className="mb-6 flex items-center justify-between">
                <h3 className="font-display text-2xl">SIZE GUIDE</h3>
                <button onClick={() => setShowSizeGuide(false)}>
                  <IconX size={24} />
                </button>
              </div>

              <table className="w-full font-sans text-sm">
                <thead>
                  <tr className="border-b border-brand-gray-300">
                    <th className="py-3 text-left font-medium">EU</th>
                    <th className="py-3 text-left font-medium">US Men</th>
                    <th className="py-3 text-left font-medium">US Women</th>
                    <th className="py-3 text-left font-medium">UK</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { eu: 38, usM: 5.5, usW: 7, uk: 5 },
                    { eu: 39, usM: 6.5, usW: 8, uk: 6 },
                    { eu: 40, usM: 7, usW: 8.5, uk: 6.5 },
                    { eu: 41, usM: 8, usW: 9.5, uk: 7 },
                    { eu: 42, usM: 8.5, usW: 10, uk: 7.5 },
                    { eu: 43, usM: 9.5, usW: 11, uk: 8.5 },
                    { eu: 44, usM: 10, usW: 11.5, uk: 9 },
                    { eu: 45, usM: 11, usW: 12.5, uk: 10 },
                    { eu: 46, usM: 12, usW: 13.5, uk: 11 },
                    { eu: 47, usM: 13, usW: 14.5, uk: 12 },
                  ].map((row) => (
                    <tr key={row.eu} className="border-b border-brand-gray-100">
                      <td className="py-3">{row.eu}</td>
                      <td className="py-3">{row.usM}</td>
                      <td className="py-3">{row.usW}</td>
                      <td className="py-3">{row.uk}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
      <CartDrawer />
      <AuthModal />
    </main>
  )
}
