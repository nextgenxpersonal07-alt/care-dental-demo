
import { MapPin, Star, Phone, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function TopBar() {
  return (
    <div className="bg-secondary text-secondary-foreground py-2 px-4 hidden md:block">
      <div className="container mx-auto flex justify-between items-center text-xs font-medium">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-1.5 hover:text-primary transition-colors cursor-default">
            <MapPin className="h-3.5 w-3.5 text-primary" />
            Byculla, Mumbai
          </div>
          <div className="flex items-center gap-1.5 hover:text-yellow-400 transition-colors cursor-default">
            <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
            5.0 Rating (58+ Reviews)
          </div>
          <div className="flex items-center gap-1.5 cursor-default">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Trusted Dental Care
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" className="h-7 text-xs font-semibold hover:bg-white/10" asChild>
            <a href="tel:+910000000000" className="flex items-center gap-1.5">
              <Phone className="h-3 w-3" /> Call Now
            </a>
          </Button>
          <Button variant="ghost" size="sm" className="h-7 text-xs font-semibold hover:bg-green-500/10 hover:text-green-400" asChild>
            <a href="https://wa.me/910000000000" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5">
              <MessageCircle className="h-3 w-3" /> WhatsApp
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}
