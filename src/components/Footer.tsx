import React from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo + Brand */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <AppLogo size={32} />
            <span className="font-display font-semibold text-base text-foreground tracking-tight">
              ChenzhouTravel
            </span>
          </Link>

          {/* Links */}
          <nav className="flex items-center gap-8 flex-wrap justify-center">
            <Link href="/" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Home</Link>
            <Link href="/attractions" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Attractions</Link>
            <Link href="/food" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Food</Link>
            <Link href="/ai-trip-planner" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">AI Trip Planner</Link>
            <Link href="/about" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">About</Link>
          </nav>

          {/* Copyright */}
          <p className="text-sm text-muted-foreground">
            © 2026 ChenzhouTravel
          </p>
        </div>
      </div>
    </footer>
  );
}