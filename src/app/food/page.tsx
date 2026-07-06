import React from 'react';
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FoodHero from './components/FoodHero';
import FoodBento from './components/FoodBento';

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
const pageUrl = `${baseUrl}/food`;

export const metadata: Metadata = {
  title: 'Chenzhou Food Guide — Authentic Hunan Cuisine & Local Dishes',
  description:
  'Explore Chenzhou\'s bold Hunan cuisine: spicy river fish, smoked meats, chili specialties, and local restaurants. Discover authentic flavors of Hunan.',
  alternates: {
    canonical: pageUrl
  },
  openGraph: {
    title: 'Chenzhou Food Guide — Authentic Hunan Cuisine',
    description: 'Explore Chenzhou\'s bold Hunan cuisine: spicy river fish, smoked meats, chili specialties, and local restaurants.',
    url: pageUrl,
    type: 'website',
    images: [
    {
      url: "https://images.unsplash.com/photo-1604044308563-47c4abff2afa",
      width: 1200,
      height: 630,
      alt: 'Vibrant spread of spicy Hunan dishes in ceramic bowls'
    }]

  }
};

export default function FoodPage() {
  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Chenzhou Food Guide — Authentic Hunan Cuisine',
    description: 'Explore Chenzhou\'s bold Hunan cuisine: spicy river fish, smoked meats, chili specialties, and local restaurants.',
    url: pageUrl,
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_180523be7-1783324967152.png"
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
        <FoodHero />
        <FoodBento />
        <Footer />
      </main>
    </>);

}