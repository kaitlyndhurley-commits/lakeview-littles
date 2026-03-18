import type { Metadata } from 'next'
import { Sora, Nunito } from 'next/font/google'
import './globals.css'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

const sora = Sora({
  subsets: ['latin'],
  variable: '--font-sora',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
})

const nunito = Nunito({
  subsets: ['latin'],
  variable: '--font-nunito',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
})

export const metadata: Metadata = {
  title: {
    default: 'Lakeview Littles — Chicago\'s North Side Family Resource',
    template: '%s · Lakeview Littles',
  },
  description:
    'Events, classes, playgrounds, pediatricians, birthday venues, and honest recommendations for moms raising kids in Lakeview, Chicago.',
  keywords: [
    'Lakeview Chicago',
    'North Side moms',
    'Chicago family resources',
    'toddler activities Chicago',
    'Lakeview kids events',
    'mommy and me Chicago',
    'Lakeview playground',
    'Chicago pediatrician',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://lakeviewlittles.com',
    siteName: 'Lakeview Littles',
    title: 'Lakeview Littles — Chicago\'s North Side Family Resource',
    description: 'Events, classes, playgrounds, and honest recommendations for Lakeview families.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lakeview Littles',
    description: 'Chicago\'s North Side family resource guide.',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sora.variable} ${nunito.variable}`}>
      <body className="font-sans bg-white text-ink min-h-screen">
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
