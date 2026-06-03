
"use client";

import { Star, Quote } from 'lucide-react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const reviews = [
  {
    name: 'Rahul Sharma',
    text: 'Excellent service and professional staff. I had a root canal done and it was surprisingly painless. Highly recommend!',
    role: 'Patient',
    rating: 5,
    avatar: 'RS'
  },
  {
    name: 'Priya Deshmukh',
    text: 'Very clean clinic with modern equipment. The doctors explain everything clearly before starting the treatment.',
    role: 'Regular Patient',
    rating: 5,
    avatar: 'PD'
  },
  {
    name: 'Amit Mehta',
    text: 'Friendly team and comfortable treatment experience. The smile makeover results exceeded my expectations.',
    role: 'Patient',
    rating: 5,
    avatar: 'AM'
  },
  {
    name: 'Sonal Kapoor',
    text: 'Best dental clinic in Byculla. Modern, efficient, and very gentle with patients who have dental anxiety.',
    role: 'Patient',
    rating: 5,
    avatar: 'SK'
  }
];

export function Reviews() {
  return (
    <section id="reviews" className="py-24 bg-background overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-4">
            Testimonials
          </div>
          <h2 className="text-3xl md:text-5xl font-headline font-bold text-secondary mb-4">
            What Our Patients Say
          </h2>
          <div className="flex items-center justify-center gap-1 text-yellow-500 mb-2">
            {[1,2,3,4,5].map(i => <Star key={i} className="h-5 w-5 fill-current" />)}
          </div>
          <p className="text-muted-foreground font-semibold">58+ Happy Reviews on Google</p>
        </div>

        <div className="max-w-5xl mx-auto px-12">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {reviews.map((review, index) => (
                <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/2">
                  <Card className="border-none shadow-xl rounded-[2rem] bg-white h-full relative overflow-hidden group">
                    <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/5 rounded-full group-hover:scale-150 transition-transform duration-700" />
                    <CardContent className="p-10 flex flex-col h-full relative z-10">
                      <Quote className="h-10 w-10 text-primary/20 mb-6" />
                      <p className="text-secondary text-lg leading-relaxed mb-8 flex-grow">
                        "{review.text}"
                      </p>
                      <div className="flex items-center gap-4">
                        <Avatar className="h-12 w-12 border-2 border-primary/20">
                          <AvatarFallback className="bg-primary/10 text-primary font-bold">{review.avatar}</AvatarFallback>
                        </Avatar>
                        <div>
                          <h4 className="font-bold text-secondary leading-none">{review.name}</h4>
                          <p className="text-xs text-muted-foreground mt-1">{review.role}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex -left-12 h-12 w-12 rounded-full border-none shadow-lg hover:bg-primary hover:text-white transition-all" />
            <CarouselNext className="hidden md:flex -right-12 h-12 w-12 rounded-full border-none shadow-lg hover:bg-primary hover:text-white transition-all" />
          </Carousel>
        </div>
      </div>
    </section>
  );
}
