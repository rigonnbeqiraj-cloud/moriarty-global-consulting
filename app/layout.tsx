import './globals.css'
import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { OrgJsonLd } from '@/lib/seo'
import { Analytics } from '@vercel/analytics/react'

export const metadata: Metadata = {
  title: "Moriarty Global Consulting",
  description: "We resolve high‑stakes problems with precision, speed, and proof.",
  openGraph: { title: "Moriarty Global Consulting", description: "When the cost of being wrong is intolerable.", type: 'website' },
  icons: { icon: '/favicon.ico' }
}
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body><Header /><main className="container py-12">{children}</main><Footer /><OrgJsonLd /><Analytics /></body></html>)
}
