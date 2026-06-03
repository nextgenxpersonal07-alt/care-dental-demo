
import { TopBar } from '@/components/layout/TopBar';
import { Header } from '@/components/layout/Header';
import { Hero } from '@/components/sections/Hero';
import { Stats } from '@/components/sections/Stats';
import { Services } from '@/components/sections/Services';
import { AIRecommender } from '@/components/sections/AIRecommender';
import { Reviews } from '@/components/sections/Reviews';
import { AppointmentForm } from '@/components/sections/AppointmentForm';
import { FAQ } from '@/components/sections/FAQ';
import { Footer } from '@/components/layout/Footer';
import { MobileCommandBar } from '@/components/ui/MobileCommandBar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { CheckCircle2, MapPin, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Home() {
  const aboutImage = PlaceHolderImages.find(img => img.id === 'about-clinic');
  const galleryImages = PlaceHolderImages.filter(img => img.id.startsWith('gallery-'));

  return (
    <main className="min-h-screen">
      <TopBar />
      <Header />
      <Hero />
      <Stats />
      
      {/* About Section */}
      <section id="about" className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white">
                <Image 
                  src={aboutImage?.imageUrl || "https://picsum.photos/seed/dentist-professional-88/800/600"} 
                  alt={aboutImage?.description || "About our clinic"}
                  width={800}
                  height={600}
                  className="object-cover"
                  data-ai-hint={aboutImage?.imageHint || "dentist professional"}
                />
              </div>
              <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-primary/10 rounded-full blur-[80px]" />
              <div className="absolute -top-10 -left-10 z-0 p-8 glass rounded-[2.5rem] shadow-xl border-white/30 hidden md:block">
                <p className="text-secondary font-bold text-4xl">15+</p>
                <p className="text-muted-foreground text-xs uppercase tracking-widest font-semibold mt-1">Years of Practice</p>
              </div>
            </div>

            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest">
                Our Story
              </div>
              <h2 className="text-3xl md:text-5xl font-headline font-bold text-secondary">
                Welcome to <span className="text-primary">CARE DENTAL CLINIC</span>
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                At CARE DENTAL, we combine world-class dental expertise with the latest technology to provide personalized care for every patient. Our luxury clinic in Byculla is designed for your ultimate comfort.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-6">
                {[
                  { title: 'Patient Comfort', desc: 'Stress-free environment designed for relaxation.' },
                  { title: 'Modern Equipment', desc: 'Precision digital imaging and high-tech tools.' },
                  { title: 'Hygiene Standards', desc: 'Multi-layer sterilization protocols.' },
                  { title: 'Personalized Care', desc: 'Treatment plans tailored to your unique goals.' }
                ].map((feature, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0 mt-1">
                      <CheckCircle2 className="h-4 w-4" />
                    </div>
                    <div>
                      <h4 className="font-bold text-secondary text-sm mb-1">{feature.title}</h4>
                      <p className="text-xs text-muted-foreground">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Button size="lg" className="rounded-full px-8 h-12">Learn More About Us</Button>
            </div>
          </div>
        </div>
      </section>

      <Services />
      <AIRecommender />

      {/* Why Choose Us */}
      <section className="py-24 bg-secondary text-white overflow-hidden relative">
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-headline font-bold mb-4">Why Choose Our Clinic?</h2>
            <p className="text-white/60 max-w-2xl mx-auto">Discover the difference of premium private dental care in Mumbai.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              'Modern Equipment', 'Experienced Dental Professionals', 'Comfortable Clinic Environment',
              'Affordable Treatment Plans', 'High Patient Satisfaction', 'Convenient Location'
            ].map((feature, idx) => (
              <div key={idx} className="p-8 rounded-[2rem] bg-white/5 border border-white/10 hover:bg-white/10 transition-all hover:scale-[1.02]">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-6">
                  <CheckCircle2 className="h-6 w-6 text-primary" />
                </div>
                <h4 className="text-lg font-bold mb-3">{feature}</h4>
                <p className="text-sm text-white/40 leading-relaxed">
                  Delivering exceptional results through attention to detail and patient safety.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Reviews />

      {/* Visual Treatment Gallery */}
      <section id="gallery" className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-headline font-bold text-secondary mb-4">Visual Treatment Gallery</h2>
            <p className="text-muted-foreground">Tour our modern facility and see where the magic happens.</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {galleryImages.map((img, idx) => (
              <div key={idx} className="group relative rounded-[2rem] overflow-hidden aspect-square shadow-xl cursor-pointer">
                <Image 
                  src={img.imageUrl} 
                  alt={img.description} 
                  fill 
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                  data-ai-hint={img.imageHint}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <p className="text-white text-xs font-bold uppercase tracking-widest">{img.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AppointmentForm />
      <FAQ />

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 bg-white rounded-[3rem] overflow-hidden shadow-2xl">
            <div className="p-12 space-y-8">
              <h2 className="text-3xl font-headline font-bold text-secondary">Visit Us Today</h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <MapPin className="h-6 w-6 text-primary shrink-0" />
                  <div>
                    <h4 className="font-bold text-secondary mb-1">Clinic Address</h4>
                    <p className="text-muted-foreground text-sm">Byculla East, Opposite Station, Mumbai 400027, Maharashtra</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Phone className="h-6 w-6 text-primary shrink-0" />
                  <div>
                    <h4 className="font-bold text-secondary mb-1">Emergency Calls</h4>
                    <p className="text-muted-foreground text-sm">+91 000 000 0000 / +91 000 000 0001</p>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-4 pt-4">
                <Button className="rounded-full shadow-lg h-12 px-8" asChild>
                   <a href="https://maps.google.com" target="_blank" rel="noopener">Get Directions</a>
                </Button>
                <Button variant="outline" className="rounded-full h-12 px-8" asChild>
                  <a href="tel:+910000000000">Call Now</a>
                </Button>
              </div>
            </div>
            <div className="relative min-h-[400px] bg-muted overflow-hidden group">
              {/* Google Map Placeholder */}
              <div className="absolute inset-0 flex items-center justify-center flex-col gap-4 p-8 text-center">
                <MapPin className="h-12 w-12 text-primary animate-bounce" />
                <p className="text-secondary font-bold">CARE DENTAL CLINIC BYCULLA</p>
                <div className="w-full h-full absolute inset-0 bg-[url('https://picsum.photos/seed/map-location-mumbai/800/800')] opacity-30 grayscale group-hover:grayscale-0 transition-all duration-700" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <MobileCommandBar />
    </main>
  );
}
