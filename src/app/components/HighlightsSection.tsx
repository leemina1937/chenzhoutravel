'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';

const highlights = [
{
  id: 'grassland',
  title: 'Yangtianhu Grassland',
  subtitle: '仰天湖草原',
  description: 'A high-altitude plateau at 1,300m — windmills, crater lakes, and hobbit cottages above the clouds.',
  tag: 'Grassland',
  image: "https://images.unsplash.com/photo-1685593248561-3df035d6bf73",
  altText: 'Vast green highland meadow with rolling hills, overcast sky, moody atmospheric mist, dark green tones',
  span: 'lg:col-span-2 lg:row-span-2'
},
{
  id: 'lake',
  title: 'Dongjiang Lake',
  subtitle: '东江湖',
  description: '28km whitewater rafting and emerald lake vistas.',
  tag: 'Lake',
  image: "https://images.unsplash.com/photo-1638239730882-fbbb30349764",
  altText: 'Turquoise mountain lake surrounded by forested peaks, misty morning, deep shadows, dramatic lighting',
  span: 'lg:col-span-1'
},
{
  id: 'hotspring',
  title: 'Yucheng Hot Springs',
  subtitle: '郴州温泉',
  description: 'Mineral-rich thermal waters at 98°C, South China\'s finest.',
  tag: 'Hot Springs',
  image: "https://images.unsplash.com/photo-1531452356868-608d8786a683",
  altText: 'Steaming natural hot spring pool surrounded by rocks and lush green vegetation, misty warm atmosphere',
  span: 'lg:col-span-1'
}];


export default function HighlightsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    const els = sectionRef?.current?.querySelectorAll('.reveal');
    els?.forEach((el) => observer?.observe(el));
    return () => observer?.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="reveal">
          <span className="text-xs uppercase tracking-widest text-muted-foreground font-semibold mb-2 block">Top Experiences</span>
          <h2 className="font-display text-section-title text-foreground">
            Chenzhou&apos;s<br />
            <span className="italic font-light text-primary">Best.</span>
          </h2>
        </div>
        <div className="reveal reveal-delay-1">
          <Link
            href="/attractions"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary border border-primary/30 rounded-full px-5 py-2.5 hover:bg-primary hover:text-primary-foreground transition-all duration-200">
            
            All Attractions
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
      {/* Bento Grid — 3 cards */}
      {/* Row 1: [col-1-2: Yangtianhu cs-2 rs-2] [col-3: DongjiangLake cs-1] */}
      {/* Row 2: [col-1-2: OCCUPIED]              [col-3: HotSprings cs-1]   */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {highlights?.map((item, i) =>
        <div
          key={item?.id}
          className={`reveal ${i > 0 ? `reveal-delay-${i}` : ''} group relative overflow-hidden rounded-3xl bg-card border border-border ${item?.span} min-h-[280px] cursor-pointer`}>
          
            <div className="absolute inset-0 overflow-hidden">
              <AppImage
              src={item?.image}
              alt={item?.altText}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover object-center transition-transform duration-700 group-hover:scale-105" />
            
            </div>
            {/* Scrim */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

            {/* Tag */}
            <div className="absolute top-4 left-4 z-10">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-white/90 text-xs font-medium">
                {item?.tag}
              </span>
            </div>

            {/* Content */}
            <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
              <h3 className="font-display font-semibold text-white text-xl md:text-2xl leading-tight">
                {item?.title}
              </h3>
              <p className="text-white/60 text-sm mt-0.5 mb-2">{item?.subtitle}</p>
              <p className="text-white/75 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300 max-w-xs">
                {item?.description}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>);

}