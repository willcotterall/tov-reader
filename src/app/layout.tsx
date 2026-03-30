import type { Metadata } from 'next'
import { Instrument_Serif, DM_Sans, JetBrains_Mono } from 'next/font/google'
import '@/styles/reader.css'
import './globals.css'

const instrumentSerif = Instrument_Serif({
  weight: '400',
  style: ['normal', 'italic'],
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

const dmSans = DM_Sans({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-ui',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  weight: ['400', '500'],
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})


export const metadata: Metadata = {
  title: 'TOV — The Open Version Bible Reader',
  description:
    'A living, AI-powered, open-source Bible translation. Every decision transparent, every rendering accountable, every word version-controlled.',
  metadataBase: new URL('https://tov.bible'),
  openGraph: {
    title: 'TOV — The Open Version',
    description: 'The most transparent Bible translation ever made.',
    type: 'website',
  },
  icons: {
    icon: '/favicon.svg',
  },
  manifest: '/manifest.json',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body style={{ minHeight: '100vh' }}>
        {children}
      </body>
    </html>
  )
}
