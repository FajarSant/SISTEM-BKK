// src/components/home/TestimonialsSection.tsx
'use client';

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  quote: string;
  rating: number;
  image: string;
  type: 'company' | 'alumni';
}

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
}

export function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  return (
    <section className="py-24 border-b border-slate-100 bg-linear-to-br from-white via-slate-50/50 to-blue-50/30">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <Badge variant="secondary" className="mx-auto w-fit px-4 py-1.5 text-[10px] font-black uppercase tracking-widest">
            Testimoni
          </Badge>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-transparent bg-clip-text bg-linear-to-r from-slate-900 to-slate-600">
            Apa Kata Mereka?
          </h2>
          <p className="text-slate-500 text-lg">Ribuan alumni dan mitra perusahaan telah merasakan manfaatnya</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, x: index === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              <Card className={`rounded-3xl p-8 relative overflow-hidden group h-full ${
                testimonial.type === "company"
                  ? "bg-white border-slate-100 shadow-lg"
                  : "bg-primary text-white shadow-xl shadow-primary/20"
              }`}>
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-current opacity-5 rounded-full blur-2xl group-hover:scale-150 transition-transform" />
                <div className="relative z-10 space-y-6">
                  <div className="flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className={`w-5 h-5 ${
                        testimonial.type === "company" ? "fill-primary text-primary" : "fill-white text-white"
                      }`} />
                    ))}
                  </div>
                  <blockquote className="text-lg md:text-xl leading-relaxed font-medium">"{testimonial.quote}"</blockquote>
                  <div className="flex items-center gap-4 pt-4 border-t border-current/10">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-sm ${
                      testimonial.type === "company" ? "bg-primary text-white" : "bg-white/20 backdrop-blur-md text-white"
                    }`}>
                      {testimonial.image}
                    </div>
                    <div>
                      <p className="font-bold">{testimonial.name}</p>
                      <p className="text-xs opacity-70 font-medium uppercase tracking-wider">
                        {testimonial.role} — {testimonial.company}
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}