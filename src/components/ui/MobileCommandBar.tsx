
"use client";

import { Phone, MessageCircle, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export function MobileCommandBar() {
  return (
    <div className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] z-50">
      <div className="glass p-3 rounded-full shadow-2xl flex items-center justify-between gap-3 border-white/40">
        <Button size="icon" className="h-12 w-12 rounded-full bg-secondary shadow-lg flex-shrink-0" asChild>
          <a href="tel:+910000000000"><Phone className="h-5 w-5" /></a>
        </Button>
        <Button size="lg" className="rounded-full flex-grow h-12 shadow-lg shadow-primary/20 text-xs font-bold" asChild>
          <Link href="#appointment"><Calendar className="mr-2 h-4 w-4" /> Book Now</Link>
        </Button>
        <Button size="icon" className="h-12 w-12 rounded-full bg-green-500 hover:bg-green-600 shadow-lg flex-shrink-0 border-none" asChild>
          <a href="https://wa.me/910000000000" target="_blank" rel="noopener noreferrer"><MessageCircle className="h-5 w-5" /></a>
        </Button>
      </div>
    </div>
  );
}
