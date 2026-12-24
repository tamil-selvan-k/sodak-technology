import type { Metadata } from 'next'
import { DM_Sans, Manrope } from 'next/font/google'
import './globals.css'
import NavigationProgress from '@/components/ui/NavigationProgress'

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
})

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-plus-jakarta',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://sodakedutech.in'),
  title: { default: 'SODAK Technology — Campus Placement Training', template: '%s — SODAK Technology' },
  description: 'Campus placement training by engineers from Amazon, Zoho, TCS and Accenture. Placement-first. Practice-led. Industry-backed.',
  icons: {
    icon: '/api/favicon',
    apple: '/api/favicon',
  },
  openGraph: {
    type: 'website',
    siteName: 'SODAK Technology',
    locale: 'en_IN',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${manrope.variable}`}>
      <body>
        <NavigationProgress />
        {children}
      </body>
    </html>
  )
}
