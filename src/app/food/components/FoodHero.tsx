import React from 'react';
import AppImage from '@/components/ui/AppImage';

export default function FoodHero() {
  return (
    <section className="relative min-h-[55vh] flex items-end overflow-hidden">
      <div className="absolute inset-0">
        <AppImage
          src="https://images.unsplash.com/photo-1564119778592-4ba489af7ecb"
          alt="Vibrant spread of spicy Hunan dishes in ceramic bowls, rich red chili sauces, dark wooden table, warm amber restaurant lighting, dramatic shadows"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center" />
        
      </div>
      {/* Scrim — white text requires dark scrim */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/20" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pb-16 pt-32 w-full">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm text-white/80 text-xs font-medium uppercase tracking-widest mb-5">
          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
          Hunan Cuisine
        </span>
        <h1 className="font-display text-hero-display text-white max-w-3xl">
          Bold, Spicy,<br />
          <span className="italic font-light text-accent">Unforgettable.</span>
        </h1>
        <p className="text-white/70 text-lg mt-4 max-w-xl leading-relaxed">
          Chenzhou&apos;s food scene draws from Hunan&apos;s fiery tradition — fresh river fish, smoked meats, and chili in everything.
        </p>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent z-10 pointer-events-none" />
    </section>);

}