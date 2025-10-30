import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'TipMe — Effortless Tips for Creators',
  description:
    'Support your favorite creators with a single tip—no accounts or logins, just pure support. Instantly create your tip page and start receiving tips via Solana on TipMe.',
  openGraph: {
    title: 'TipMe — Effortless Tips for Creators',
    description:
      'Easily tip creators with Solana. No registration needed—create your unique page and start receiving tips instantly.',
    type: 'website',
    url: 'https://tipme.com', // Update to your actual deployment domain
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TipMe — Effortless Tips for Creators',
    description:
      'A modern tipping platform for creators, built on Solana. No login, no accounts—just tips.',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='en'>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#0A0A0A] text-white`}
      >
        {children}
      </body>
    </html>
  )
}
