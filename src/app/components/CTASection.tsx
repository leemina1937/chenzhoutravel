'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';

export default function CTASection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('active');
        });
      },
      { threshold: 0.2 }
    );
    const els = sectionRef?.current?.querySelectorAll('.reveal');
    els?.forEach((el) => observer?.observe(el));
    return () => observer?.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 px-6 lg:px-8 text-center max-w-4xl mx-auto">
      <span className="reveal inline-block text-xs uppercase tracking-widest text-muted-foreground font-semibold mb-4">Start Exploring</span>
      <h2 className="reveal reveal-delay-1 font-display text-section-title text-foreground mb-6">
        Ready to discover<br />
        <span className="italic font-light text-primary">Chenzhou?</span>
      </h2>
      <p className="reveal reveal-delay-2 text-muted-foreground text-lg leading-relaxed max-w-xl mx-auto mb-10">
        Browse top attractions, explore local Hunan cuisine, or get practical travel tips for your visit.
      </p>
      <div className="reveal reveal-delay-3 flex flex-col sm:flex-row items-center justify-center gap-4">
        <Link
          href="/attractions"
          className="group inline-flex items-center gap-2.5 px-8 py-4 bg-primary text-primary-foreground rounded-full font-semibold text-base hover:bg-secondary transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg shadow-primary/25"
        >
          Explore Attractions
          <svg className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 5l7 7-7 7" />
          </svg>
        </Link>
        <Link
          href="/food"
          className="inline-flex items-center gap-2 px-8 py-4 border border-border rounded-full font-medium text-base text-foreground hover:bg-muted transition-all duration-200"
        >
          Browse Local Food
        </Link>
      </div>
    </section>
  );
}