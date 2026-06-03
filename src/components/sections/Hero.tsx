
"use client";

import Image from 'next/image';
import { CheckCircle2, Star, ShieldCheck, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-bg');
  const secondaryImage = PlaceHolderImages.find(img => img.id === 'about-clinic');

  return (
    <section className="relative pt-32 pb-20 overflow-hidden min-h-[90vh] flex items-center bg-background">
      {/* Background Image Container */}
      <div className="absolute inset-0 z-0">
        <Image 
          src={heroImage?.imageUrl || "https://picsum.photos/seed/dental-clinic-bg/1920/1080"} 
          alt={heroImage?.description || "Care Dental Clinic"}
          fill
          className="object-cover opacity-30"
          priority
          data-ai-hint="dental clinic"
        />
        {/* Stronger overlay to ensure text visibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-transparent z-10" />
      </div>

      <div className="container mx-auto px-4 relative z-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-in fade-in slide-in-from-left duration-1000">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary font-bold text-xs uppercase tracking-wider">
              <Zap className="h-3.5 w-3.5" /> Premium Dental Experience
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-headline font-bold text-secondary leading-tight">
              Brightening Smiles in <span className="text-primary">Byculla, Mumbai</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed font-semibold">
              Experience world-class dental care with a gentle touch. We use state-of-the-art technology to ensure your comfort and the best results.
            </p>

            <div className="flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-1.5">
                <div className="flex -space-x-2">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-muted overflow-hidden relative">
                      <Image 
                        src={`https://picsum.photos/seed/patient-profile-${i}/40/40`} 
                        alt="Happy Patient" 
                        fill
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
                <div className="ml-2">
                  <div className="flex items-center text-yellow-500">
                    <Star className="h-3 w-3 fill-current" />
                    <Star className="h-3 w-3 fill-current" />
                    <Star className="h-3 w-3 fill-current" />
                    <Star className="h-3 w-3 fill-current" />
                    <Star className="h-3 w-3 fill-current" />
                  </div>
                  <p className="text-[10px] font-bold text-secondary">5.0 Google Rating</p>
                </div>
              </div>
              <div className="h-10 w-px bg-border hidden sm:block" />
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-primary" />
                <span className="text-sm font-semibold text-secondary">Hygienic & Safe</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button size="lg" className="rounded-full h-14 px-8 text-base shadow-xl shadow-primary/20 hover:scale-105 transition-all" asChild>
                <a href="#appointment">Book Appointment</a>
              </Button>
              <Button size="lg" variant="outline" className="rounded-full h-14 px-8 text-base border-secondary/20 hover:bg-secondary/5 transition-all" asChild>
                <a href="tel:+910000000000">Call Now</a>
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              {['Expert Doctors', 'Pain-Free Care', 'Modern Clinic'].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm font-bold text-secondary">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="hidden lg:block relative animate-in fade-in zoom-in duration-1000">
            <div className="relative z-10 rounded-[3rem] overflow-hidden border-8 border-white shadow-2xl aspect-[4/3]">
              <Image 
                src={secondaryImage?.imageUrl || "https://picsum.photos/seed/dentist-professional/800/600"}
                alt={secondaryImage?.description || "Expert Dentist"}
                fill
                className="object-cover"
                data-ai-hint={secondaryImage?.imageHint || "dentist professional"}
              />
            </div>
            {/* Floating glass card */}
            <div className="absolute -bottom-10 -left-10 z-20 glass p-6 rounded-3xl shadow-2xl max-w-[240px] animate-bounce duration-[3000ms]">
              <div className="flex items-center gap-4 mb-3">
                <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center text-white">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold text-secondary leading-none">Safe Clinic</h4>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-widest mt-1">100% Sterile</p>
                </div>
              </div>
              <p className="text-xs text-muted-foreground">Certified professionals using sterilized world-class equipment.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
