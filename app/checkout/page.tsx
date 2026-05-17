import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'

export default function CheckoutPage() {
  return (
    <main className="min-h-screen bg-brand-black">
      <Navbar />

      <div className="mx-auto flex min-h-[60vh] max-w-[1440px] flex-col items-center justify-center px-5 py-24 text-center lg:px-12">
        <h1 className="font-display text-5xl uppercase text-white">CHECKOUT</h1>
        <p className="mt-6 max-w-md font-sans text-lg text-brand-gray-300">
          Checkout functionality coming soon. This is a demo storefront showcasing the STORIVIA brand experience.
        </p>
        <Link
          href="/shop"
          className="mt-10 flex h-12 items-center justify-center bg-brand-red px-10 font-display text-base tracking-wider text-white transition-colors hover:bg-brand-red-dark"
        >
          CONTINUE SHOPPING
        </Link>
      </div>

      <Footer />
    </main>
  )
}
