import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { CartDrawer } from '@/components/cart-drawer'
import { AuthModal } from '@/components/auth-modal'
import { HeroSection } from '@/components/home/hero-section'
import { TickerBar } from '@/components/home/ticker-bar'
import { NewArrivalsSection } from '@/components/home/new-arrivals-section'
import { CountdownSection } from '@/components/home/countdown-section'
import { LimitedEditionSection } from '@/components/home/limited-edition-section'
import { MysteryBoxTeaser } from '@/components/home/mystery-box-teaser'
import { HowItWorksSection } from '@/components/home/how-it-works-section'

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <TickerBar />
      <NewArrivalsSection />
      <CountdownSection />
      <LimitedEditionSection />
      <MysteryBoxTeaser />
      <HowItWorksSection />
      <Footer />
      <CartDrawer />
      <AuthModal />
    </main>
  )
}
