
"use client";

import { Check, ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const services = [
  {
    title: 'Teeth Cleaning',
    description: 'Professional cleaning to remove plaque and prevent tooth decay.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><path d="M12 2v2"/><path d="m19 9-2 2"/><path d="M22 12h-2"/><path d="m19 15-2-2"/><path d="M12 22v-2"/><path d="m5 15 2-2"/><path d="M2 12h2"/><path d="m5 9 2 2"/><path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z"/></svg>
    )
  },
  {
    title: 'Teeth Polishing',
    description: 'Smoothing tooth surfaces for a radiant and shining smile.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>
    )
  },
  {
    title: 'Root Canal Treatment',
    description: 'Painless RCT procedures to save infected or damaged teeth.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/><path d="m12 14-4-4"/><path d="m12 14 4 4"/><path d="m12 14-4 4"/></svg>
    )
  },
  {
    title: 'Dental Crowns',
    description: 'Strong, natural-looking porcelain crowns for tooth restoration.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7z"/><path d="M19 16v4a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-4"/></svg>
    )
  },
  {
    title: 'Dental Implants',
    description: 'Advanced permanent tooth replacement with life-long results.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><path d="M12 2v20"/><path d="M7 7h10"/><path d="M7 12h10"/><path d="M7 17h10"/></svg>
    )
  },
  {
    title: 'Smile Makeover',
    description: 'Customized cosmetic dentistry to transform your entire look.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><path d="M9 9h.01"/><path d="M15 9h.01"/></svg>
    )
  }
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-4">
              Our Expertise
            </div>
            <h2 className="text-3xl md:text-5xl font-headline font-bold text-secondary">
              High-End Dental <span className="text-primary">Services</span>
            </h2>
          </div>
          <Button variant="outline" className="rounded-full px-8 h-12 hidden md:flex border-secondary/10 hover:bg-secondary/5">
            View All Treatments
          </Button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <Card 
              key={idx} 
              className="group border-none shadow-sm hover:shadow-2xl transition-all duration-500 rounded-[2rem] bg-background hover:-translate-y-2 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                {service.icon}
              </div>
              <CardContent className="p-10">
                <div className="w-16 h-16 rounded-2xl bg-white shadow-lg flex items-center justify-center mb-8 group-hover:bg-primary transition-colors duration-500">
                  <div className="group-hover:text-white transition-colors duration-500">
                    {service.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-secondary mb-3">{service.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {service.description}
                </p>
                <Link href="#appointment" className="inline-flex items-center text-sm font-bold text-primary group-hover:translate-x-1 transition-transform">
                  Learn More <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

import Link from 'next/link';
