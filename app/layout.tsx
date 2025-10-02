import type React from "react"
import type { Metadata } from "next"
import { Newsreader, Figtree } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { Toaster } from "@/components/ui/toaster"
import { Suspense } from "react"

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  display: "swap",
})

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Kilifi Web Studio | Queen Lisa Omondi — Bringing Businesses Online",
  description:
    "Queen Lisa helps Kilifi businesses go online with high-converting websites, local SEO, WhatsApp funnels, and booking systems. Get a free site audit and start driving sales.",
  openGraph: {
    title: "Kilifi Web Studio | Queen Lisa Omondi",
    description: "High‑converting websites for Kilifi businesses. Local SEO, e‑commerce, bookings, WhatsApp funnels.",
    type: "website",
    images: [
      {
        url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
      },
    ],
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${newsreader.variable} ${figtree.variable}`}>
      <body className="font-body antialiased">
        <Suspense fallback={null}>
          <Navbar />
          {children}
          <Footer />
          <Toaster />
          <Analytics />
        </Suspense>
      </body>
    </html>
  )
}
