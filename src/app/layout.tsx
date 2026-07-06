import React from 'react';
import type { Metadata, Viewport } from 'next';
import { DM_Sans, Fraunces } from 'next/font/google';
import '../styles/tailwind.css';

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap'
});

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-fraunces',
  display: 'swap'
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1
};

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: 'ChenzhouTravel — Discover Hunan\'s Hidden Gem',
  description:
  'Explore Chenzhou, China — high-altitude grasslands, Dongjiang Lake, mineral hot springs, and bold Hunan cuisine. Plan your trip today.',
  alternates: {
    canonical: baseUrl
  },
  openGraph: {
    title: 'ChenzhouTravel — Discover Hunan\'s Hidden Gem',
    description: 'Explore Chenzhou, China — high-altitude grasslands, Dongjiang Lake, mineral hot springs, and bold Hunan cuisine.',
    url: baseUrl,
    siteName: 'ChenzhouTravel',
    type: 'website',
    images: [
    {
      url: "https://img.rocket.new/generatedImages/rocket_gen_img_1ead38684-1783324973028.png",
      width: 1200,
      height: 630,
      alt: 'Misty mountain peaks at dawn in Chenzhou, Hunan'
    }]

  },
  twitter: {
    card: 'summary_large_image',
    title: 'ChenzhouTravel — Discover Hunan\'s Hidden Gem',
    description: 'Explore Chenzhou, China — high-altitude grasslands, Dongjiang Lake, mineral hot springs, and bold Hunan cuisine.',
    images: ["https://img.rocket.new/generatedImages/rocket_gen_img_1923daa5d-1775907731820.png"]
  },
  icons: {
    icon: [{ url: '/favicon.ico', type: 'image/x-icon' }]
  }
};

export default function RootLayout({
  children
}: Readonly<{children: React.ReactNode;}>) {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'ChenzhouTravel',
    url: baseUrl,
    description: 'Travel guide and trip planning for Chenzhou, Hunan, China',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1923daa5d-1775907731820.png",
    sameAs: []
  };

  return (
    <html lang="en" className={`${dmSans.variable} ${fraunces.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema)
          }} />

        <script type="module" async src="https://static.rocket.new/rocket-web.js?_cfg=https%3A%2F%2Fchenzhoutr7632back.builtwithrocket.new&_be=https%3A%2F%2Fappanalytics.rocket.new&_v=0.1.19" />
        <script type="module" defer src="https://static.rocket.new/rocket-shot.js?v=0.0.2" /></head>
      <body className={dmSans.className}>
        {children}
</body>
    </html>);

}