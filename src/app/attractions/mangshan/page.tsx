'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AppImage from '@/components/ui/AppImage';

const galleryImages = [
{
  src: "https://img.rocket.new/generatedImages/rocket_gen_img_1c965a11c-1783325298060.png",
  alt: 'Ancient dense subtropical forest with towering trees and filtered green light at Mangshan Nature Reserve'
},
{
  src: "https://images.unsplash.com/photo-1728227845185-38f1f8070402",
  alt: 'Misty ancient forest with tall trees and atmospheric green light filtering through the canopy'
},
{
  src: "https://images.unsplash.com/photo-1564766929366-eb06ba76f760",
  alt: 'Dense subtropical forest interior with lush undergrowth and dappled sunlight'
},
{
  src: "https://images.unsplash.com/photo-1587033167358-c228bec5e09f",
  alt: 'Dramatic rocky mountain peak rising above a sea of forest in a nature reserve'
},
{
  src: "https://images.unsplash.com/photo-1564946608174-f2d38bc9eb8d",
  alt: 'Waterfall cascading through ancient forest with mossy rocks and lush vegetation'
},
{
  src: "https://images.unsplash.com/photo-1571164593185-43750ffa7f99",
  alt: 'Panoramic view from a mountain summit over a vast forested valley'
}];


const infoCards = [
{
  icon:
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>,

  label: 'Opening Hours',
  value: '08:00 – 17:00',
  sub: 'Last entry at 15:30'
},
{
  icon:
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z" />
      </svg>,

  label: 'Entrance Fee',
  value: '¥100 per person',
  sub: 'Cable car extra: ¥60'
},
{
  icon:
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </svg>,

  label: 'Reserve Size',
  value: '200,000 hectares',
  sub: 'National nature reserve'
},
{
  icon:
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
      </svg>,

  label: 'Getting There',
  value: 'Bus from Chenzhou',
  sub: '~2 hours from city centre'
}];


const highlights = [
{ emoji: '🐍', title: 'Mangshan Pit Viper', desc: 'Home to the rare Mangshan pit viper — one of China\'s most distinctive endemic snake species.' },
{ emoji: '⛰️', title: 'Wuzhifeng Peak', desc: 'The "Five Finger Peak" offers dramatic rock formations and sweeping views over the reserve.' },
{ emoji: '🌿', title: 'Ancient Forest', desc: 'Trees over 1,000 years old stand in the core zone — some of the oldest subtropical forest in China.' },
{ emoji: '🦅', title: 'Wildlife Sanctuary', desc: 'Over 200 bird species and rare mammals including clouded leopards have been recorded here.' }];


export default function MangshanPage() {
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
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-green-600/20 border border-green-600/30 text-green-200 text-xs font-medium mb-4">
              Nature Reserve · Hiking
            </span>
            <h1 className="font-display text-4xl md:text-6xl font-semibold text-white max-w-3xl leading-tight">
              Mangshan Nature Reserve
            </h1>
            <p className="text-white/60 text-lg mt-2">莽山风景区</p>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-background to-transparent z-10 pointer-events-none" />
        </section>

        {/* Photo Gallery Thumbnails */}
        <section className="max-w-7xl mx-auto px-6 lg:px-8 -mt-6 relative z-20">
          <div className="flex gap-3 overflow-x-auto pb-2">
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
                  Mangshan National Nature Reserve is one of China's most biodiverse protected areas — a vast, ancient subtropical forest straddling the border between Hunan and Guangdong provinces. Covering over 200,000 hectares, it is home to ecosystems that have remained largely undisturbed for thousands of years, and the sheer density of life here is extraordinary.
                </p>
                <p>
                  The reserve is perhaps best known internationally as the home of the Mangshan pit viper (Trimeresurus mangshanensis), a striking green snake with a white-tipped tail that was only discovered by science in 1990. Fewer than 500 individuals are thought to exist in the wild, making a sighting genuinely rare — but the knowledge that they're out there adds a certain frisson to every forest walk.
                </p>
                <p>
                  The Wuzhifeng scenic area within the reserve is the main visitor destination, featuring dramatic rock formations, ancient trees, and a cable car that lifts you above the forest canopy for panoramic views. Hiking trails range from gentle valley walks to challenging ridge routes, and the forest is at its most magical in early morning when mist fills the valleys and the light filters green through the canopy.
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
                  title="Mangshan Nature Reserve Map"
                  src="https://maps.google.com/maps?q=Mangshan+Nature+Reserve+Chenzhou+Hunan&output=embed&z=11"
                  className="w-full h-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade" />
                
              </div>
              <p className="text-muted-foreground text-sm mt-3">
                📍 Mangshan National Nature Reserve, Yizhang County, Chenzhou, Hunan Province
              </p>
            </div>
          </div>

          {/* Right: Visitor Info + Booking */}
          <div className="space-y-6">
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

            <div className="rounded-2xl border border-border bg-muted p-6 space-y-3">
              <h3 className="font-display font-semibold text-foreground text-lg mb-4">Book & Plan</h3>
              <a
                href="https://www.trip.com/travel-guide/attraction/chenzhou/mangshan-national-nature-reserve/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between w-full px-4 py-3 rounded-xl bg-accent text-accent-foreground font-semibold text-sm hover:bg-accent/90 transition-all hover:scale-[1.02] active:scale-95">
                
                <span>Book on Trip.com</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                </svg>
              </a>
              <a
                href="https://www.mafengwo.cn/poi/5756.html"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between w-full px-4 py-3 rounded-xl border border-border text-foreground font-medium text-sm hover:bg-background transition-all hover:scale-[1.02] active:scale-95">
                
                <span>View on Mafengwo</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                </svg>
              </a>
              <a
                href="https://www.xiaohongshu.com/search_result?keyword=莽山风景区"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between w-full px-4 py-3 rounded-xl border border-border text-foreground font-medium text-sm hover:bg-background transition-all hover:scale-[1.02] active:scale-95">
                
                <span>Photos on Xiaohongshu</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                </svg>
              </a>
            </div>

            <div className="rounded-2xl bg-primary p-6 text-white">
              <h3 className="font-display font-semibold text-lg mb-2">Plan Your Visit</h3>
              <p className="text-white/70 text-sm mb-4 leading-relaxed">
                Get a personalised Mangshan hiking itinerary from our AI travel assistant.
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