
"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Services', href: '#services' },
    { name: 'About', href: '#about' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <header 
      className={cn(
        "fixed top-0 md:top-auto w-full z-50 transition-all duration-300",
        isScrolled 
          ? "bg-white/90 backdrop-blur-md shadow-md py-3" 
          : "bg-transparent py-5"
      )}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg group-hover:rotate-12 transition-transform">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2c-.5 0-1 .5-1 1s.5 1 1 1 1-.5 1-1-.5-1-1-1Z"/><path d="M16 12a4 4 0 0 1-8 0v-4c0-3.3 2.7-6 6-6s6 2.7 6 6v4a4 4 0 0 1-4 4Z"/><path d="M22 13s-1.5-1-3.5-1-3.5 1-3.5 1"/><path d="M2 13s1.5-1 3.5-1 3.5 1 3.5 1"/><path d="M12 22a7 7 0 0 0 7-7v-1H5v1a7 7 0 0 0 7 7Z"/></svg>
          </div>
          <div>
            <span className="block font-headline text-lg font-bold leading-none text-secondary">CARE DENTAL</span>
            <span className="block font-headline text-[10px] font-bold tracking-[0.2em] text-primary uppercase">Clinic Byculla</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className="font-medium text-sm text-secondary/80 hover:text-primary transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <Button asChild className="rounded-full shadow-lg hover:shadow-primary/20 transition-all">
            <Link href="#appointment">Book Appointment</Link>
          </Button>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-secondary p-1"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div 
        className={cn(
          "md:hidden fixed inset-0 top-[60px] bg-white z-40 transition-transform duration-300 transform",
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex flex-col p-8 gap-6 h-full bg-background">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className="text-2xl font-headline font-semibold text-secondary"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <div className="mt-auto flex flex-col gap-4">
            <Button size="lg" className="rounded-full w-full" asChild onClick={() => setIsMobileMenuOpen(false)}>
              <Link href="#appointment">Book Appointment</Link>
            </Button>
            <Button size="lg" variant="outline" className="rounded-full w-full" asChild onClick={() => setIsMobileMenuOpen(false)}>
              <a href="tel:+910000000000"><Phone className="mr-2 h-4 w-4" /> Call Now</a>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
