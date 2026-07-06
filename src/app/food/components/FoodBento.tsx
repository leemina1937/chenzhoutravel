'use client';

import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

const dishes = [
{
  id: 'rice-noodles',
  name: 'Rice Noodles',
  chinese: '米粉',
  flavor: 'Savory · Spicy',
  description: 'Silky hand-pulled rice noodles in a rich pork bone broth with chili oil, pickled vegetables, and crispy shallots. A Chenzhou breakfast staple.',
  image: "https://images.unsplash.com/photo-1607567127753-8cbfea120e71",
  alt: 'Bowl of steaming rice noodles in rich broth with green herbs and chili oil, warm amber restaurant lighting, dark background',
  span: 'md:col-span-1 md:row-span-2',
  minHeight: 'min-h-[380px]'
},
{
  id: 'smoked-meat',
  name: 'Smoked Pork (腊肉)',
  chinese: '腊肉',
  flavor: 'Smoky · Rich',
  description: 'Slow-smoked over pine wood for weeks. Thinly sliced and stir-fried with chili and garlic — a Hunan winter tradition.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_161d88344-1768745400509.png",
  alt: 'Glistening slices of smoked cured pork with chili and garlic stir fry, dark cast iron pan, warm orange light',
  span: 'md:col-span-2',
  minHeight: 'min-h-[200px]'
},
{
  id: 'spicy-fish',
  name: 'Dongjiang Lake Fish',
  chinese: '东江鱼',
  flavor: 'Spicy · Fresh',
  description: 'Fresh river fish from Dongjiang Lake, braised with Hunan dried chilies and fermented black beans.',
  image: "https://images.unsplash.com/photo-1616557938378-1128a35743a3",
  alt: 'Whole braised fish in spicy red chili sauce in clay pot, steam rising, dark dramatic lighting',
  span: 'md:col-span-1',
  minHeight: 'min-h-[200px]'
},
{
  id: 'hot-pot',
  name: 'Hunan Hot Pot',
  chinese: '湖南火锅',
  flavor: 'Fiery · Numbing',
  description: 'A Hunan-style hot pot with a lard-based spicy broth loaded with dried chilies and Sichuan peppercorn. Communal and unforgettable.',
  image: "https://images.unsplash.com/photo-1729675200405-1de207231728",
  alt: 'Bubbling hot pot with red chili broth, assorted raw ingredients around the pot, warm intimate restaurant lighting',
  span: 'md:col-span-2',
  minHeight: 'min-h-[200px]'
},
{
  id: 'stinky-tofu',
  name: 'Stinky Tofu',
  chinese: '臭豆腐',
  flavor: 'Pungent · Crispy',
  description: 'Hunan-style fermented tofu, deep-fried golden and served with chili sauce. The smell is intense; the flavor is extraordinary.',
  image: "https://images.unsplash.com/photo-1575887281194-c791bd0271ec",
  alt: 'Golden crispy fried tofu pieces on a plate with red chili dipping sauce, street food setting, warm light',
  span: 'md:col-span-1',
  minHeight: 'min-h-[220px]'
}];


const flavorBadgeColors: Record<string, string> = {
  'Savory · Spicy': 'bg-red-500/15 text-red-300 border-red-500/25',
  'Smoky · Rich': 'bg-amber-600/15 text-amber-300 border-amber-600/25',
  'Spicy · Fresh': 'bg-orange-500/15 text-orange-300 border-orange-500/25',
  'Fiery · Numbing': 'bg-red-700/15 text-red-200 border-red-700/25',
  'Pungent · Crispy': 'bg-yellow-600/15 text-yellow-300 border-yellow-600/25'
};

export default function FoodBento() {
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
          Must-Try Dishes
        </h2>
        <p className="text-muted-foreground text-base max-w-xl">
          Hunan food is defined by chili, smoke, and fermented flavors. These six dishes tell Chenzhou&apos;s culinary story.
        </p>
      </div>

      {/* BENTO GRID AUDIT:
            Array has 5 cards: [RiceNoodles, SmokedMeat, SpicyFish, HotPot, StinkyTofu]
            Row 1: [col-1: RiceNoodles cs-1 rs-2] [col-2-3: SmokedMeat cs-2]
            Row 2: [col-1: OCCUPIED]              [col-2: SpicyFish cs-1] [col-3: EMPTY → expand SpicyFish or add card]
            Corrected plan with 5 cards:
            Row 1: [col-1: RiceNoodles cs-1 rs-2] [col-2-3: SmokedMeat cs-2]
            Row 2: [col-1: OCCUPIED]              [col-2-3: SpicyFish cs-2]
            Row 3: [col-1-2: HotPot cs-2]         [col-3: StinkyTofu cs-1]
            Placed 5/5 cards ✓
         */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* RiceNoodles — col-1, row-span-2 */}
        <div className="reveal group relative overflow-hidden rounded-3xl md:col-span-1 md:row-span-2 min-h-[380px] cursor-pointer">
          <FoodCard dish={dishes[0]} />
        </div>

        {/* SmokedMeat — col-2-3 */}
        <div className="reveal reveal-delay-1 group relative overflow-hidden rounded-3xl md:col-span-2 min-h-[200px] cursor-pointer">
          <FoodCard dish={dishes[1]} />
        </div>

        {/* SpicyFish — col-2-3 */}
        <div className="reveal reveal-delay-2 group relative overflow-hidden rounded-3xl md:col-span-2 min-h-[200px] cursor-pointer">
          <FoodCard dish={dishes[2]} />
        </div>

        {/* HotPot — col-1-2 */}
        <div className="reveal reveal-delay-3 group relative overflow-hidden rounded-3xl md:col-span-2 min-h-[220px] cursor-pointer">
          <FoodCard dish={dishes[3]} />
        </div>

        {/* StinkyTofu — col-3 */}
        <div className="reveal reveal-delay-4 group relative overflow-hidden rounded-3xl md:col-span-1 min-h-[220px] cursor-pointer">
          <FoodCard dish={dishes[4]} />
        </div>
      </div>

      {/* Food tip */}
      <div className="reveal reveal-delay-3 mt-10 p-6 rounded-2xl bg-muted border border-border flex flex-col md:flex-row items-start md:items-center gap-4">
        <div className="w-10 h-10 rounded-full bg-accent/15 flex items-center justify-center flex-shrink-0">
          <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
          </svg>
        </div>
        <div>
          <p className="font-semibold text-foreground text-sm mb-0.5">Spice Warning</p>
          <p className="text-muted-foreground text-sm">Hunan cuisine is genuinely spicy — not decorative. Ask for <strong className="text-foreground">微辣 (wēi là)</strong> for mild, <strong className="text-foreground">中辣 (zhōng là)</strong> for medium, or embrace <strong className="text-foreground">特辣 (tè là)</strong> if you dare.</p>
        </div>
      </div>
    </section>);

}

function FoodCard({ dish }: {dish: (typeof dishes)[number];}) {
  return (
    <>
      <div className="absolute inset-0">
        <AppImage
          src={dish.image}
          alt={dish.alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover object-center transition-transform duration-700 group-hover:scale-105" />
        
      </div>
      {/* Scrim */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

      {/* Flavor badge */}
      <div className="absolute top-4 left-4 z-10">
        <span className={`inline-flex items-center px-3 py-1 rounded-full border text-xs font-medium backdrop-blur-sm ${
        flavorBadgeColors[dish.flavor] ?? 'bg-white/15 text-white/90 border-white/20'}`
        }>
          {dish.flavor}
        </span>
      </div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-5 z-10">
        <h3 className="font-display font-semibold text-white text-lg leading-tight">{dish.name}</h3>
        <p className="text-white/50 text-xs mt-0.5 mb-2">{dish.chinese}</p>
        <p className="text-white/70 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300 max-w-xs">
          {dish.description}
        </p>
      </div>
    </>);

}