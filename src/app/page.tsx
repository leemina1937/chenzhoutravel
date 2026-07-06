import React from 'react';
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from './components/HeroSection';
import HighlightsSection from './components/HighlightsSection';
import WhyChenzhou from './components/WhyChenzhou';
import CTASection from './components/CTASection';

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export const metadata: Metadata = {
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
    type: 'website',
    images: [
    {
      url: "https://img.rocket.new/generatedImages/rocket_gen_img_1ead38684-1783324973028.png",
      width: 1200,
      height: 630,
      alt: 'Misty mountain peaks at dawn in Chenzhou, Hunan'
    }]

  }
};

export default function HomePage() {
  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'ChenzhouTravel — Discover Hunan\'s Hidden Gem',
    description: 'Explore Chenzhou, China — high-altitude grasslands, Dongjiang Lake, mineral hot springs, and bold Hunan cuisine.',
    url: baseUrl,
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1be6c740b-1783324967050.png"
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(webPageSchema)
        }} />
      
      <main className="overflow-x-hidden">
        <Header />
        <HeroSection />
        <HighlightsSection />
        <WhyChenzhou />
        <CTASection />
        <Footer />
      </main>
    </>);

}