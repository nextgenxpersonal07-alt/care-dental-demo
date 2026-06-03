
"use client";

import { useEffect, useState } from 'react';
import { Star, Users, Award, ShieldCheck } from 'lucide-react';

export function Stats() {
  const stats = [
    { label: 'Patient Reviews', value: '58+', icon: Users, suffix: 'Happy Clients' },
    { label: 'Google Rating', value: '5.0', icon: Star, suffix: 'Excellence' },
    { label: 'Clinical Care', value: '100%', icon: Award, suffix: 'Patient Focused' },
    { label: 'Technology', value: 'Modern', icon: ShieldCheck, suffix: 'State of Art' },
  ];

  return (
    <section className="py-20 bg-secondary relative overflow-hidden">
      {/* Decorative shapes */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] -ml-32 -mt-32" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center group">
              <div className="mb-4 inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white/5 border border-white/10 text-primary group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                <stat.icon className="h-7 w-7" />
              </div>
              <h3 className="text-3xl md:text-5xl font-bold text-white mb-2 leading-none">
                {stat.value}
              </h3>
              <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-1">{stat.label}</p>
              <p className="text-[10px] text-white/40 uppercase tracking-[0.2em]">{stat.suffix}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
