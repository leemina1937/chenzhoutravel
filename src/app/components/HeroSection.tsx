'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';

export default function HeroSection() {
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (bgRef?.current) {
        const progress = Math.min(scrollY / 800, 1);
        const blurVal = progress * 20;
        const brightnessVal = 1 - progress * 0.65;
        const scaleVal = 1 + progress * 0.06;
        bgRef.current.style.filter = `blur(${blurVal}px) brightness(${brightnessVal})`;
        bgRef.current.style.transform = `scale(${scaleVal})`;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative min-h-screen flex items-end overflow-hidden grain-overlay">
      {/* Background Image with scrollBlur */}
      <div ref={bgRef} className="absolute inset-0 w-full h-full will-change-transform transition-none">
        <AppImage
          src="https://images.unsplash.com/photo-1645013937286-7f283262c61d"
          alt="Misty mountain peaks at dawn, deep green forested slopes, dramatic low-lying clouds, dark atmospheric lighting, cinematic landscape"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center" />
        
      </div>
      {/* Gradient scrim — white text requires dark scrim */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20 z-10" />
      {/* Content */}
      <div ref={contentRef} className="relative z-20 w-full max-w-7xl mx-auto px-6 lg:px-8 pb-16 md:pb-24 pt-32">
        <div className="max-w-4xl">
          {/* Eyebrow */}
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm text-white/80 text-xs font-medium uppercase tracking-widest mb-6"
            style={{ animation: 'fadeInSlide 0.8s ease-out 0.3s forwards', opacity: 0 }}>
            
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            Hunan Province, China
          </div>

          {/* Main Headline */}
          <h1
            className="font-display text-hero-display text-white mb-6 leading-none"
            style={{ animation: 'slideInBlur 1.2s ease-out 0.1s forwards', opacity: 0 }}>
            
            Where Mountains<br />
            <span className="italic font-light text-accent">Meet Mist.</span>
          </h1>

          {/* Subheadline */}
          <p
            className="text-lg md:text-xl text-white/75 leading-relaxed max-w-xl mb-10"
            style={{ animation: 'fadeInUp 0.8s ease-out 0.6s forwards', opacity: 0 }}>
            
            Hot springs at 98°C, high-altitude grasslands, whitewater rafting on Dongjiang Lake — Chenzhou is Hunan&apos;s best-kept secret.
          </p>

          {/* CTAs */}
          <div
            className="flex flex-col sm:flex-row items-start sm:items-center gap-4"
            style={{ animation: 'fadeInScale 0.8s ease-out 0.9s forwards', opacity: 0 }}>
            
            <Link
              href="/attractions"
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 bg-accent text-accent-foreground rounded-full font-semibold text-base hover:bg-accent/90 transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg shadow-black/20">
              
              Explore Attractions
              <svg className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </Link>
            <Link
              href="/food"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/25 text-white/90 font-medium text-base hover:bg-white/10 backdrop-blur-sm transition-all duration-200">
              
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8.25v-1.5m0 1.5c-1.355 0-2.697.056-4.024.166C6.845 8.51 6 9.473 6 10.608v2.513m6-4.871c1.355 0 2.697.056 4.024.166C17.155 8.51 18 9.473 18 10.608v2.513m-3-4.871v-1.5m-6 1.5v-1.5m12 9.75l-1.5.75a3.354 3.354 0 01-3 0 3.354 3.354 0 00-3 0 3.354 3.354 0 01-3 0 3.354 3.354 0 00-3 0L3 16.5m15-3.379a48.474 48.474 0 00-6-.371c-2.032 0-4.034.126-6 .371m12 0c.39.049.777.102 1.163.16 1.07.16 1.837 1.094 1.837 2.175v5.169c0 .621-.504 1.125-1.125 1.125H4.125A1.125 1.125 0 013 20.625v-5.17c0-1.08.768-2.014 1.837-2.174A47.78 47.78 0 015 13.12" />
              </svg>
              Discover Local Food
            </Link>
          </div>
        </div>

        {/* Stat chips */}
        <div
          className="flex flex-wrap gap-3 mt-12"
          style={{ animation: 'fadeInUp 0.6s ease-out 1.2s forwards', opacity: 0 }}>
          
          {[
          { label: 'Hot Springs', value: '98°C' },
          { label: 'Altitude', value: '1,300m' },
          { label: 'Rafting', value: '28km' }]?.
          map((stat) =>
          <div key={stat?.label} className="glass-dark rounded-2xl px-5 py-3 flex items-center gap-3">
              <span className="text-xl font-display font-semibold text-accent">{stat?.value}</span>
              <span className="text-white/60 text-sm">{stat?.label}</span>
            </div>
          )}
        </div>
      </div>
      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-20 pointer-events-none" />
    </section>);

}