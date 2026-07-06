import React from 'react';
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AttractionsHero from './components/AttractionsHero';
import AttractionsBento from './components/AttractionsBento';

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
const pageUrl = `${baseUrl}/attractions`;

export const metadata: Metadata = {
  title: 'Top Attractions in Chenzhou, Hunan — Grasslands, Lakes & Hot Springs',
  description:
  'Discover Chenzhou\'s best attractions: Yangtianhu Grassland at 1,300m, Dongjiang Lake rafting, Mangshan hiking, and mineral hot springs. Plan your visit.',
  alternates: {
    canonical: pageUrl
  },
  openGraph: {
    title: 'Top Attractions in Chenzhou, Hunan',
    description: 'Discover Chenzhou\'s best attractions: Yangtianhu Grassland, Dongjiang Lake, Mangshan, and mineral hot springs.',
    url: pageUrl,
    type: 'website',
    images: [
    {
      url: "https://img.rocket.new/generatedImages/rocket_gen_img_140eb6412-1783324969513.png",
      width: 1200,
      height: 630,
      alt: 'Aerial view of dramatic mountain ranges with misty valleys in Chenzhou'
    }]

  }
};

export default function AttractionsPage() {
  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Top Attractions in Chenzhou, Hunan',
    description: 'Discover Chenzhou\'s best attractions: Yangtianhu Grassland, Dongjiang Lake, Mangshan, and mineral hot springs.',
    url: pageUrl,
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_12e176a11-1783324967145.png"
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
        <AttractionsHero />
        <AttractionsBento />
        <Footer />
      </main>
    </>);

}