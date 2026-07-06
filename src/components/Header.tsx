'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';

const navLinks = [
  { label: 'Attractions', href: '/attractions' },
  { label: 'Food', href: '/food' },
  { label: 'AI Trip Planner', href: '/ai-trip-planner' },
  { label: 'About', href: '/about' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-primary/95 backdrop-blur-xl shadow-lg shadow-black/20'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <AppLogo
              size={36}
              className="transition-transform duration-300 group-hover:scale-105"
            />
            <span className="font-display font-semibold text-lg text-white tracking-tight hidden sm:block">
              ChenzhouTravel
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks?.map((link) => (
              <Link
                key={link?.href}
                href={link?.href}
                className="text-sm font-medium text-white/80 hover:text-white transition-colors duration-200"
              >
                {link?.label}
              </Link>
            ))}
            <Link
              href="/ai-trip-planner"
              className="px-5 py-2.5 bg-accent text-accent-foreground rounded-full text-sm font-semibold hover:bg-accent/90 transition-all duration-200 hover:scale-105 active:scale-95"
            >
              Plan Your Trip
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="lg:hidden flex items-center justify-center w-11 h-11 rounded-full bg-white/10 border border-white/20 text-white backdrop-blur-sm"
          >
            {menuOpen ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m18 6-12 12" /><path d="m6 6 12 12" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 6h16" /><path d="M4 12h16" /><path d="M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>
      {/* Mobile Menu Overlay */}
      {menuOpen && (
        <div className="lg:hidden fixed inset-0 bg-primary/98 backdrop-blur-xl z-40 flex flex-col pt-20 px-6 pb-8">
          <nav className="flex flex-col gap-6 mt-8">
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="text-2xl font-display font-medium text-white/80 hover:text-white transition-colors"
            >
              Home
            </Link>
            {navLinks?.map((link) => (
              <Link
                key={link?.href}
                href={link?.href}
                onClick={() => setMenuOpen(false)}
                className="text-2xl font-display font-medium text-white/80 hover:text-white transition-colors"
              >
                {link?.label}
              </Link>
            ))}
          </nav>
          <div className="mt-auto pt-8 border-t border-white/10">
            <Link
              href="/ai-trip-planner"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center w-full py-4 bg-accent text-accent-foreground rounded-full font-semibold text-base"
            >
              Plan Your Trip
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}