'use client';

import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';
import Link from 'next/link';

const attractions = [
{
  id: 'yangtianhu',
  title: 'Yangtianhu Grassland',
  subtitle: '仰天湖草原',
  category: 'Grassland',
  altitude: '1,300m',
  description: 'High-altitude plateau above the clouds with windmills, a crater lake, hobbit cottages, and a cute pet park. Peak season tickets: ¥120.',
  image: "https://images.unsplash.com/photo-1680736998154-807e16c9a0b8",
  alt: 'Expansive highland meadow with rolling green hills, overcast sky, moody atmospheric fog drifting across grassland',
  span: 'md:col-span-2 md:row-span-2',
  minHeight: 'min-h-[380px]',
  href: '/attractions/yangtianhu',
},
{
  id: 'dongjiang',
  title: 'Dongjiang Lake',
  subtitle: '东江湖',
  category: 'Lake',
  altitude: null,
  description: '28km whitewater rafting route, emerald lake vistas, and the famous Bailang photo loop.',
  image: "https://images.unsplash.com/photo-1722380196788-8dce4a44527d",
  alt: 'Turquoise mountain lake surrounded by dark forested peaks, morning mist, deep atmospheric shadows',
  span: 'md:col-span-1',
  minHeight: 'min-h-[220px]',
  href: '/attractions/dongjiang',
},
{
  id: 'mangshan',
  title: 'Mangshan Nature Reserve',
  subtitle: '莽山风景区',
  category: 'Nature',
  altitude: null,
  description: 'Ancient subtropical forest home to the rare Mangshan pit viper. Wuzhifeng scenic area with dramatic rock formations.',
  image: "https://images.unsplash.com/photo-1707573058016-c86c30ac0004",
  alt: 'Ancient dense subtropical forest with towering trees, filtered green light, dark undergrowth, mysterious atmosphere',
  span: 'md:col-span-1',
  minHeight: 'min-h-[220px]',
  href: '/attractions/mangshan',
},
{
  id: 'hotsprings',
  title: 'Yucheng Hot Springs',
  subtitle: '郴州温泉',
  category: 'Hot Springs',
  altitude: null,
  description: 'Mineral-rich thermal waters reaching 98°C. One of South China\'s most abundant geothermal resources.',
  image: "https://images.unsplash.com/photo-1706334345160-cea386ac4cee",
  alt: 'Steaming natural hot spring pool with mineral-rich water, rocks and lush vegetation, warm misty atmosphere',
  span: 'md:col-span-1',
  minHeight: 'min-h-[220px]',
  href: null,
},
{
  id: 'feitianshan',
  title: 'Feitianshan Geopark',
  subtitle: '飞天山地质公园',
  category: 'Geopark',
  altitude: null,
  description: 'National geopark featuring spectacular red sandstone formations and ancient geological history.',
  image: "https://images.unsplash.com/photo-1591040666925-868d5f7c0d14",
  alt: 'Red sandstone rock formations in dramatic landscape, warm earth tones, geological strata visible, cinematic lighting',
  span: 'md:col-span-1',
  minHeight: 'min-h-[220px]',
  href: null,
},
{
  id: 'gaoyi',
  title: 'Gaoyi Mountain Resort',
  subtitle: '高椅岭景区',
  category: 'Mountain',
  altitude: null,
  description: 'Popular mountain resort with panoramic ridgeline hikes and sweeping views over the Hunan countryside.',
  image: "https://images.unsplash.com/photo-1711400248805-80abb6db3f78",
  alt: 'Mountain ridge panoramic view with sweeping green valleys below, dramatic sky, moody cinematic atmosphere',
  span: 'md:col-span-1',
  minHeight: 'min-h-[220px]',
  href: null,
}];


const categoryColors: Record<string, string> = {
  Grassland: 'bg-emerald-500/20 text-emerald-200 border-emerald-500/30',
  Lake: 'bg-sky-500/20 text-sky-200 border-sky-500/30',
  Nature: 'bg-green-600/20 text-green-200 border-green-600/30',
  'Hot Springs': 'bg-orange-500/20 text-orange-200 border-orange-500/30',
  Geopark: 'bg-amber-600/20 text-amber-200 border-amber-600/30',
  Mountain: 'bg-slate-500/20 text-slate-200 border-slate-500/30'
};

export default function AttractionsBento() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('active');
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    const els = sectionRef.current?.querySelectorAll('.reveal');
    els?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-16 px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-10 reveal">
        <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground mb-2">
          Six Must-See Destinations
        </h2>
        <p className="text-muted-foreground text-base">
          Each with its own character — plan your itinerary around these Chenzhou highlights.
        </p>
      </div>

      {/* BENTO GRID AUDIT:
            Array has 6 cards: [Yangtianhu, Dongjiang, Mangshan, HotSprings, Feitianshan, Gaoyi]
            Row 1: [col-1-2: Yangtianhu cs-2 rs-2] [col-3: Dongjiang cs-1]
            Row 2: [col-1-2: OCCUPIED]              [col-3: Mangshan cs-1]
            Row 3: [col-1: HotSprings cs-1]         [col-2: Feitianshan cs-1] [col-3: Gaoyi cs-1]
            Placed 6/6 cards ✓
         */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {attractions.map((item, i) => {
          const CardWrapper = item.href ? Link : 'div';
          const wrapperProps = item.href ? { href: item.href } : {};
          return (
          <CardWrapper
            key={item.id}
            {...(wrapperProps as any)}
            className={`reveal ${i > 0 ? `reveal-delay-${Math.min(i, 5)}` : ''} group relative overflow-hidden rounded-3xl ${item.span} ${item.minHeight} cursor-pointer`}>
          
            <div className="absolute inset-0">
              <AppImage
              src={item.image}
              alt={item.alt}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover object-center transition-transform duration-700 group-hover:scale-105" />
            
            </div>
            {/* Scrim */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

            {/* Category tag */}
            <div className="absolute top-4 left-4 z-10">
              <span className={`inline-flex items-center px-3 py-1 rounded-full border text-xs font-medium backdrop-blur-sm ${categoryColors[item.category] ?? 'bg-white/15 text-white/90 border-white/20'}`}>
                {item.category}
              </span>
            </div>

            {/* Altitude badge */}
            {item.altitude &&
          <div className="absolute top-4 right-4 z-10">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-accent/90 text-accent-foreground text-xs font-semibold">
                  {item.altitude}
                </span>
              </div>
          }

            {/* Content */}
            <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
              <h3 className="font-display font-semibold text-white text-xl leading-tight">{item.title}</h3>
              <p className="text-white/55 text-sm mt-0.5 mb-3">{item.subtitle}</p>
              <p className="text-white/70 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300 max-w-xs">
                {item.description}
              </p>
              {item.href && (
                <span className="inline-flex items-center gap-1.5 mt-3 text-accent text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Explore
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </span>
              )}
            </div>
          </CardWrapper>
          );
        })}
      </div>

      {/* Travel tip */}
      <div className="reveal reveal-delay-3 mt-10 p-6 rounded-2xl bg-muted border border-border flex flex-col md:flex-row items-start md:items-center gap-4">
        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
          <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
          </svg>
        </div>
        <div>
          <p className="font-semibold text-foreground text-sm mb-0.5">Getting There</p>
          <p className="text-muted-foreground text-sm">High-speed rail to <strong className="text-foreground">Chenzhou West Station (郴州西站)</strong> — under 3 hours from Guangzhou, 2.5 hours from Changsha.</p>
        </div>
      </div>
    </section>);

}