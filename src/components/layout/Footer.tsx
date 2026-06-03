
import Link from 'next/link';
import { MapPin, Phone, Mail, Instagram, Facebook, Twitter, Linkedin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-secondary text-white pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-white shadow-lg">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2c-.5 0-1 .5-1 1s.5 1 1 1 1-.5 1-1-.5-1-1-1Z"/><path d="M16 12a4 4 0 0 1-8 0v-4c0-3.3 2.7-6 6-6s6 2.7 6 6v4a4 4 0 0 1-4 4Z"/><path d="M22 13s-1.5-1-3.5-1-3.5 1-3.5 1"/><path d="M2 13s1.5-1 3.5-1 3.5 1 3.5 1"/><path d="M12 22a7 7 0 0 0 7-7v-1H5v1a7 7 0 0 0 7 7Z"/></svg>
              </div>
              <div>
                <span className="block font-headline text-xl font-bold leading-none">CARE DENTAL</span>
                <span className="block font-headline text-[10px] font-bold tracking-[0.2em] text-primary uppercase">Clinic Byculla</span>
              </div>
            </Link>
            <p className="text-white/60 leading-relaxed text-sm">
              Trusted Dental Care for Healthy and Confident Smiles. Providing high-end clinical expertise in the heart of Mumbai.
            </p>
            <div className="flex items-center gap-4">
              {[Instagram, Facebook, Twitter, Linkedin].map((Icon, i) => (
                <Link key={i} href="#" className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary hover:border-primary transition-all">
                  <Icon className="h-4 w-4" />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'About Clinic', 'Our Services', 'Patient Reviews', 'Book Appointment'].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-white/60 hover:text-primary text-sm transition-colors flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-primary" /> {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Services</h4>
            <ul className="space-y-4">
              {['Dental Implants', 'Smile Makeover', 'Root Canal Treatment', 'Teeth Cleaning', 'Dental Crowns'].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-white/60 hover:text-primary text-sm transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary shrink-0" />
                <span className="text-white/60 text-sm">Byculla East, Mumbai,<br />Maharashtra 400027, India</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <span className="text-white/60 text-sm">+91 000 000 0000</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <span className="text-white/60 text-sm">contact@caredentalmumbai.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/40 text-xs">
            © {new Date().getFullYear()} CARE DENTAL CLINIC. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-xs text-white/40">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
