'use client';

import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

const stats = [
{ value: '3', unit: 'Provinces', label: 'Hunan, Guangdong & Jiangxi border' },
{ value: '98°C', unit: '', label: 'Hot spring water temperature' },
{ value: '28km', unit: '', label: 'Dongjiang whitewater rafting route' },
{ value: '1,300m', unit: '', label: 'Yangtianhu Grassland altitude' }];


export default function WhyChenzhou() {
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
    <section ref={sectionRef} className="py-16 px-6 lg:px-8 bg-primary text-primary-foreground rounded-[2.5rem] mx-4 md:mx-8 mb-20 overflow-hidden relative">
      {/* Decorative blob */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10 pointer-events-none" style={{ background: 'radial-gradient(circle, #C9A84C 0%, transparent 70%)', transform: 'translate(30%, -30%)' }} />
      <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-10 pointer-events-none" style={{ background: 'radial-gradient(circle, #C9A84C 0%, transparent 70%)', transform: 'translate(-30%, 30%)' }} />
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Copy */}
          <div>
            <span className="reveal text-xs uppercase tracking-widest text-accent font-semibold mb-4 block">Why Chenzhou</span>
            <h2 className="reveal reveal-delay-1 font-display text-section-title text-primary-foreground mb-6">
              South China&apos;s<br />
              <span className="italic font-light opacity-70">best-kept secret.</span>
            </h2>
            <p className="reveal reveal-delay-2 text-primary-foreground/70 text-lg leading-relaxed mb-10">
              Perched at the crossroads of three provinces, Chenzhou offers dramatic scenery that rivals any destination in China — without the crowds. Arrive by high-speed rail in under 3 hours from Guangzhou.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-5">
              {stats?.map((stat, i) =>
              <div
                key={stat?.label}
                className={`reveal reveal-delay-${i + 2} p-5 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors duration-300`}>
                
                  <div className="flex items-baseline gap-1 mb-1">
                    <span className="font-display text-2xl font-bold text-accent">{stat?.value}</span>
                    {stat?.unit && <span className="text-primary-foreground/60 text-sm">{stat?.unit}</span>}
                  </div>
                  <p className="text-primary-foreground/60 text-sm leading-snug">{stat?.label}</p>
                </div>
              )}
            </div>
          </div>

          {/* Right: Image stack */}
          <div className="reveal reveal-delay-2 relative h-[420px] md:h-[500px]">
            <div className="absolute inset-0 rounded-3xl overflow-hidden">
              <AppImage
                src="https://img.rocket.new/generatedImages/rocket_gen_img_1d4f4cef8-1772906932500.png"
                alt="Dramatic mountain landscape at golden hour, dark forested peaks, warm amber light, cinematic atmosphere"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center" />
              
              <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-transparent" />
            </div>
            {/* Travel info card */}
            <div className="absolute bottom-6 left-6 right-6 glass-dark rounded-2xl p-5">
              <p className="text-white/50 text-xs uppercase tracking-widest mb-2">Best Time to Visit</p>
              <p className="text-white font-semibold text-base mb-1">May – October</p>
              <p className="text-white/60 text-sm">Rafting season: Jun 15 – Aug 31 · Summer camping at Yangtianhu</p>
            </div>
          </div>
        </div>
      </div>
    </section>);

}