import React from 'react';
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
const pageUrl = `${baseUrl}/about`;

const teamMembers = [
{
  name: 'Li Wei',
  role: 'Local Travel Expert',
  bio: 'Born and raised in Chenzhou, Li Wei has explored every corner of the city and surrounding mountains.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_135426b0d-1772388422511.png",
  alt: 'Li Wei, a smiling Chinese man in his 30s, local travel expert from Chenzhou'
},
{
  name: 'Chen Mei',
  role: 'Food & Culture Writer',
  bio: 'Chen Mei documents the rich culinary traditions of Hunan province with a focus on Chenzhou specialties.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1d5a2d451-1773073410744.png",
  alt: 'Chen Mei, a young Chinese woman with a warm smile, food and culture writer'
},
{
  name: 'Zhang Hao',
  role: 'Nature & Adventure Guide',
  bio: 'Zhang Hao leads hiking expeditions through Mangshan and whitewater rafting at Dongjiang Lake.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_141061e1f-1772250439988.png",
  alt: 'Zhang Hao, an athletic Chinese man outdoors, nature and adventure guide'
}];

const stats = [
{ value: '6+', label: 'Top Attractions' },
{ value: '50+', label: 'Local Dishes' },
{ value: '1,300m', label: 'Yangtianhu Altitude' },
{ value: '28km', label: 'Rafting Route' }];

export const metadata: Metadata = {
  title: 'About ChenzhouTravel — Local Experts & Guides',
  description:
  'Meet the ChenzhouTravel team: local experts, travel guides, and food writers dedicated to sharing authentic Chenzhou experiences.',
  alternates: {
    canonical: pageUrl
  },
  openGraph: {
    title: 'About ChenzhouTravel — Local Experts & Guides',
    description: 'Meet the ChenzhouTravel team: local experts, travel guides, and food writers dedicated to sharing authentic Chenzhou experiences.',
    url: pageUrl,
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

export default function AboutPage() {
  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'About ChenzhouTravel — Local Experts & Guides',
    description: 'Meet the ChenzhouTravel team: local experts, travel guides, and food writers dedicated to sharing authentic Chenzhou experiences.',
    url: pageUrl,
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_16fe1728a-1765873684605.png"
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(webPageSchema)
        }} />
      
      <main className="min-h-screen bg-background overflow-x-hidden">
        <Header />
        {/* Hero */}
        <section className="pt-28 pb-16 bg-primary text-white text-center px-6">
          <div className="max-w-2xl mx-auto">
            <span className="inline-block px-3 py-1 rounded-full bg-accent/20 text-accent text-xs font-semibold uppercase tracking-widest mb-4">
              Our Story
            </span>
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
              About ChenzhouTravel
            </h1>
            <p className="text-white/70 text-base md:text-lg leading-relaxed">
              We are passionate locals and travel enthusiasts dedicated to sharing the hidden beauty of Chenzhou, Hunan with the world.
            </p>
          </div>
        </section>
        {/* Stats */}
        <section className="py-12 border-b border-border">
          <div className="max-w-4xl mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {stats?.map((stat) =>
              <div key={stat?.label}>
                  <p className="font-display text-4xl font-bold text-primary">{stat?.value}</p>
                  <p className="text-sm text-muted-foreground mt-1">{stat?.label}</p>
                </div>
              )}
            </div>
          </div>
        </section>
        {/* Mission */}
        <section className="py-16 px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
              Our Mission
            </h2>
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-6">
              Chenzhou sits at the crossroads of Hunan, Guangdong, and Jiangxi provinces — a city rich in natural wonders, from the cloud-level Yangtianhu Grassland to the crystal waters of Dongjiang Lake and the mineral-rich hot springs that have made it famous across South China.
            </p>
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
              Our mission is simple: help travelers discover the authentic Chenzhou experience — its landscapes, its flavors, and its warm local culture — with honest, up-to-date travel guidance.
            </p>
          </div>
        </section>
        {/* Team */}
        <section className="py-16 px-6 bg-card border-t border-border">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
                Meet the Team
              </h2>
              <p className="text-muted-foreground">Local experts who know Chenzhou inside out.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {teamMembers?.map((member) =>
              <div key={member?.name} className="text-center">
                  <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-4 border-4 border-accent/30">
                    <img
                    src={member?.image}
                    alt={member?.alt}
                    className="w-full h-full object-cover" />
                  
                  </div>
                  <h3 className="font-display text-lg font-semibold text-foreground">{member?.name}</h3>
                  <p className="text-accent text-sm font-medium mb-2">{member?.role}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed">{member?.bio}</p>
                </div>
              )}
            </div>
          </div>
        </section>
        {/* Contact CTA */}
        <section className="py-16 px-6 text-center">
          <div className="max-w-xl mx-auto">
            <h2 className="font-display text-3xl font-bold text-foreground mb-4">Get in Touch</h2>
            <p className="text-muted-foreground mb-6">
              Have questions about visiting Chenzhou? Our team is happy to help you plan your trip.
            </p>
            <a
              href="/ai-trip-planner"
              className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-white rounded-full font-semibold hover:bg-primary/90 transition-all duration-200 hover:scale-105 active:scale-95">
              
              Chat with AI Planner
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
              </svg>
            </a>
          </div>
        </section>
        <Footer />
      </main>
    </>);

}