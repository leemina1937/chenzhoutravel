'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AppImage from '@/components/ui/AppImage';

const galleryImages = [
{
  src: "https://img.rocket.new/generatedImages/rocket_gen_img_19a91d258-1783325298425.png",
  alt: 'Expansive highland meadow with rolling green hills and windmills at Yangtianhu Grassland'
},
{
  src: "https://images.unsplash.com/photo-1671707588576-d92849626f1d",
  alt: 'Misty mountain plateau with lush green grass and dramatic overcast sky'
},
{
  src: "https://images.unsplash.com/photo-1653197658166-9b6d2f52dc87",
  alt: 'Panoramic highland landscape with rolling hills and atmospheric fog'
},
{
  src: "https://images.unsplash.com/photo-1588534605000-cda31cbcb7dd",
  alt: 'Green meadow stretching to the horizon under a dramatic cloudy sky'
},
{
  src: "https://images.unsplash.com/photo-1672104421193-d8e40d6c5357",
  alt: 'Serene highland lake surrounded by grassland and mountain peaks'
},
{
  src: "https://images.unsplash.com/photo-1660556160588-d3ca27695bb2",
  alt: 'Rustic hobbit-style cottages nestled in a green highland meadow'
}];


const infoCards = [
{
  icon:
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>,

  label: 'Opening Hours',
  value: '08:00 – 18:00',
  sub: 'Daily, year-round'
},
{
  icon:
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z" />
      </svg>,

  label: 'Entrance Fee',
  value: '¥120 (peak season)',
  sub: '¥80 off-season'
},
{
  icon:
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </svg>,

  label: 'Altitude',
  value: '1,300m above sea level',
  sub: 'Bring a warm layer'
},
{
  icon:
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
      </svg>,

  label: 'Getting There',
  value: 'Bus from Chenzhou',
  sub: '~90 min from city centre'
}];


const highlights = [
{ emoji: '🌬️', title: 'Wind Farm', desc: 'Dozens of towering turbines dot the plateau — a surreal, cinematic backdrop.' },
{ emoji: '🏡', title: 'Hobbit Cottages', desc: 'Whimsical earth-mound lodges you can rent for an overnight highland stay.' },
{ emoji: '🦙', title: 'Pet Park', desc: 'Alpacas, rabbits, and deer roam a dedicated animal park on the plateau.' },
{ emoji: '🌊', title: 'Crater Lake', desc: 'A serene volcanic crater lake sits at the heart of the grassland.' }];


export default function YangtianhuPage() {
  const [activePhoto, setActivePhoto] = useState(0);

  return (
    <>
      <main className="overflow-x-hidden bg-background">
        <Header />

        {/* Hero */}
        <section className="relative min-h-[65vh] flex items-end overflow-hidden">
          <div className="absolute inset-0">
            <AppImage
              src={galleryImages?.[activePhoto]?.src}
              alt={galleryImages?.[activePhoto]?.alt}
              fill
              priority
              sizes="100vw"
              className="object-cover object-center transition-all duration-700" />
            
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/20" />

          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pb-16 pt-32 w-full">
            <Link
              href="/attractions"
              className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm mb-6 transition-colors group">
              
              <svg className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
              </svg>
              All Attractions
            </Link>
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-200 text-xs font-medium mb-4">
              Grassland · 1,300m
            </span>
            <h1 className="font-display text-4xl md:text-6xl font-semibold text-white max-w-3xl leading-tight">
              Yangtianhu Grassland
            </h1>
            <p className="text-white/60 text-lg mt-2">仰天湖草原</p>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-background to-transparent z-10 pointer-events-none" />
        </section>

        {/* Photo Gallery Thumbnails */}
        <section className="max-w-7xl mx-auto px-6 lg:px-8 -mt-6 relative z-20">
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {galleryImages?.map((img, i) =>
            <button
              key={i}
              onClick={() => setActivePhoto(i)}
              className={`relative flex-shrink-0 w-24 h-16 rounded-xl overflow-hidden border-2 transition-all duration-200 ${
              activePhoto === i ? 'border-accent scale-105' : 'border-white/20 opacity-60 hover:opacity-90'}`
              }>
              
                <AppImage src={img?.src} alt={img?.alt} fill sizes="96px" className="object-cover" />
              </button>
            )}
          </div>
        </section>

        {/* Main Content */}
        <section className="max-w-7xl mx-auto px-6 lg:px-8 py-14 grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left: Description + Highlights */}
          <div className="lg:col-span-2 space-y-10">
            <div>
              <h2 className="font-display text-2xl font-semibold text-foreground mb-4">About This Attraction</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Perched at 1,300 metres above sea level in the Nanling Mountains, Yangtianhu Grassland is one of South China's most dramatic high-altitude plateaus. The name translates roughly to "Lake Gazing at the Sky" — a nod to the mirror-like crater lake that sits at the heart of the meadow, perfectly reflecting the clouds above.
                </p>
                <p>
                  Unlike the manicured parks of coastal China, Yangtianhu feels genuinely wild. Dozens of wind turbines rise from the plateau's edge, their blades turning slowly against the grey sky. In summer, the grassland turns a vivid emerald; in autumn, golden hues sweep across the hillsides. Even on overcast days — which are common at this altitude — the atmosphere is hauntingly beautiful.
                </p>
                <p>
                  The resort area has grown considerably in recent years, adding hobbit-style earth-mound cottages for overnight stays, a pet park with alpacas and deer, horse-riding trails, and a small amusement zone for families. Despite the additions, the core landscape remains unspoiled and worth every minute of the journey.
                </p>
              </div>
            </div>

            {/* Highlights Grid */}
            <div>
              <h2 className="font-display text-2xl font-semibold text-foreground mb-5">Highlights</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {highlights?.map((h) =>
                <div key={h?.title} className="p-5 rounded-2xl bg-muted border border-border">
                    <span className="text-2xl mb-3 block">{h?.emoji}</span>
                    <h3 className="font-semibold text-foreground mb-1">{h?.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{h?.desc}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Map Embed */}
            <div>
              <h2 className="font-display text-2xl font-semibold text-foreground mb-4">Location</h2>
              <div className="rounded-2xl overflow-hidden border border-border h-72 bg-muted relative">
                <iframe
                  title="Yangtianhu Grassland Map"
                  src="https://maps.google.com/maps?q=Yangtianhu+Grassland+Chenzhou+Hunan&output=embed&z=11"
                  className="w-full h-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade" />
                
              </div>
              <p className="text-muted-foreground text-sm mt-3">
                📍 Yangtianhu Scenic Area, Yizhang County, Chenzhou, Hunan Province
              </p>
            </div>
          </div>

          {/* Right: Visitor Info + Booking */}
          <div className="space-y-6">
            {/* Info Cards */}
            <div className="rounded-2xl border border-border bg-muted p-6 space-y-5">
              <h3 className="font-display font-semibold text-foreground text-lg">Visitor Info</h3>
              {infoCards?.map((card) =>
              <div key={card?.label} className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0 mt-0.5">
                    {card?.icon}
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wide mb-0.5">{card?.label}</p>
                    <p className="font-semibold text-foreground text-sm">{card?.value}</p>
                    <p className="text-muted-foreground text-xs">{card?.sub}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Booking Links */}
            <div className="rounded-2xl border border-border bg-muted p-6 space-y-3">
              <h3 className="font-display font-semibold text-foreground text-lg mb-4">Book & Plan</h3>
              <a
                href="https://www.trip.com/travel-guide/attraction/chenzhou/yangtianhu-grassland/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between w-full px-4 py-3 rounded-xl bg-accent text-accent-foreground font-semibold text-sm hover:bg-accent/90 transition-all hover:scale-[1.02] active:scale-95">
                
                <span>Book on Trip.com</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                </svg>
              </a>
              <a
                href="https://www.mafengwo.cn/poi/5754.html"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between w-full px-4 py-3 rounded-xl border border-border text-foreground font-medium text-sm hover:bg-background transition-all hover:scale-[1.02] active:scale-95">
                
                <span>View on Mafengwo</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                </svg>
              </a>
              <a
                href="https://www.xiaohongshu.com/search_result?keyword=仰天湖草原"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between w-full px-4 py-3 rounded-xl border border-border text-foreground font-medium text-sm hover:bg-background transition-all hover:scale-[1.02] active:scale-95">
                
                <span>Photos on Xiaohongshu</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                </svg>
              </a>
            </div>

            {/* AI Planner CTA */}
            <div className="rounded-2xl bg-primary p-6 text-white">
              <h3 className="font-display font-semibold text-lg mb-2">Plan Your Visit</h3>
              <p className="text-white/70 text-sm mb-4 leading-relaxed">
                Get a personalised Yangtianhu itinerary from our AI travel assistant.
              </p>
              <Link
                href="/ai-trip-planner"
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-accent text-accent-foreground font-semibold text-sm hover:bg-accent/90 transition-all">
                
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
                </svg>
                Ask AI Planner
              </Link>
            </div>
          </div>
        </section>

        {/* Back to Attractions */}
        <section className="max-w-7xl mx-auto px-6 lg:px-8 pb-16">
          <div className="border-t border-border pt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="text-muted-foreground text-sm">Explore more Chenzhou attractions</p>
              <h3 className="font-display font-semibold text-foreground text-xl mt-1">See All Six Destinations</h3>
            </div>
            <Link
              href="/attractions"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-white font-semibold text-sm hover:bg-primary/90 transition-all hover:scale-105 active:scale-95">
              
              View All Attractions
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </div>
        </section>

        <Footer />
      </main>
    </>);

}