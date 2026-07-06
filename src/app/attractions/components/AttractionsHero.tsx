import React from 'react';
import AppImage from '@/components/ui/AppImage';

export default function AttractionsHero() {
  return (
    <section className="relative min-h-[55vh] flex items-end overflow-hidden">
      <div className="absolute inset-0">
        <AppImage
          src="https://images.unsplash.com/photo-1730296584762-2403799e2a32"
          alt="Aerial view of dramatic mountain ranges with misty valleys, dense forest, overcast moody sky, dark cinematic tones"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center" />
        
      </div>
      {/* Scrim */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/25" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pb-16 pt-32 w-full">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm text-white/80 text-xs font-medium uppercase tracking-widest mb-5">
          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
          Chenzhou, Hunan
        </span>
        <h1 className="font-display text-hero-display text-white max-w-3xl">
          Top Attractions
        </h1>
        <p className="text-white/70 text-lg mt-4 max-w-xl leading-relaxed">
          From cloud-level grasslands to steaming hot springs — six unmissable experiences in Chenzhou.
        </p>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent z-10 pointer-events-none" />
    </section>);

}