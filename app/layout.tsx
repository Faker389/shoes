import type { Metadata } from 'next'
import { Bebas_Neue, DM_Sans } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'STORIVIA | Authenticated Sneaker Resale',
  description: 'Own the story. Skip the hype tax. Premium authenticated sneakers priced below market resale value.',
  keywords: ['sneakers', 'resale', 'authenticated', 'Nike', 'Jordan', 'Adidas', 'luxury'],
  openGraph: {
    title: 'STORIVIA | Authenticated Sneaker Resale',
    description: 'Own the story. Skip the hype tax. Premium authenticated sneakers priced below market resale value.',
    type: 'website',
    siteName: 'STORIVIA',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'STORIVIA | Authenticated Sneaker Resale',
    description: 'Own the story. Skip the hype tax.',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${bebasNeue.variable} ${dmSans.variable} bg-brand-black`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
