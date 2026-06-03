
"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Do you accept walk-in patients?",
    answer: "While we prioritize scheduled appointments to ensure minimal waiting times, we do accept walk-in patients for dental emergencies based on availability."
  },
  {
    question: "What dental treatments do you offer?",
    answer: "CARE DENTAL CLINIC offers a full range of services including Teeth Cleaning, RCT, Dental Implants, Smile Makeovers, Orthodontics, and Preventive Care."
  },
  {
    question: "How can I book an appointment?",
    answer: "You can book an appointment easily through our online booking form, by calling us at our clinic number, or via WhatsApp."
  },
  {
    question: "What are your clinic timings?",
    answer: "We are open Monday through Saturday from 10:00 AM to 08:00 PM. We are closed on Sundays except for pre-scheduled emergency cases."
  }
];

export function FAQ() {
  return (
    <section id="faq" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-4">
              Help Center
            </div>
            <h2 className="text-3xl md:text-5xl font-headline font-bold text-secondary">
              Frequently Asked <span className="text-primary">Questions</span>
            </h2>
          </div>

          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, idx) => (
              <AccordionItem key={idx} value={`item-${idx}`} className="border-none bg-white rounded-3xl px-8 shadow-sm">
                <AccordionTrigger className="hover:no-underline py-6 text-lg font-bold text-secondary text-left">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-6 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
