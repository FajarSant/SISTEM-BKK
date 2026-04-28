// src/components/home/TestimonialsSection.tsx
'use client';

import { motion, Variants } from "framer-motion";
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

// Animation variants untuk muncul dari bawah
const fadeInUpVariants: Variants = {
  hidden: { 
    opacity: 0, 
    y: 50,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.25, 0.1, 0.25, 1], // Smooth cubic-bezier
    }
  }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    }
  }
};

const headerVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

export function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  return (
    <section className="py-24 border-b border-slate-100 bg-gradient-to-br from-white via-slate-50/50 to-blue-50/30 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Header dengan animasi dari bawah */}
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <Badge variant="secondary" className="mx-auto w-fit px-4 py-1.5 text-[10px] font-black uppercase tracking-widest">
            Testimoni
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-slate-900 to-slate-600">
            Apa Kata Mereka?
          </h2>
          <p className="text-slate-500 text-base sm:text-lg">Ribuan alumni dan mitra perusahaan telah merasakan manfaatnya</p>
        </motion.div>

        {/* Cards container dengan stagger effect */}
        <motion.div 
          className="grid lg:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2, margin: "-50px" }}
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              variants={fadeInUpVariants}
              custom={index}
              whileHover={{ 
                y: -8,
                transition: { duration: 0.3 }
              }}
              className="h-full"
            >
              <Card className={`rounded-2xl sm:rounded-3xl p-6 sm:p-8 relative overflow-hidden group h-full ${
                testimonial.type === "company"
                  ? "bg-white border-slate-100 shadow-lg hover:shadow-xl transition-shadow"
                  : "bg-gradient-to-br from-primary to-primary/90 text-white shadow-xl shadow-primary/20"
              }`}>
                {/* Animated background effect */}
                <motion.div 
                  className={`absolute -top-10 -right-10 w-32 h-32 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500 ${
                    testimonial.type === "company" 
                      ? "bg-primary/5" 
                      : "bg-white/10"
                  }`}
                />
                
                <div className="relative z-10 space-y-4 sm:space-y-6">
                  {/* Rating Stars */}
                  <div className="flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`w-4 h-4 sm:w-5 sm:h-5 ${
                          testimonial.type === "company" 
                            ? "fill-primary text-primary" 
                            : "fill-white text-white"
                        }`} 
                      />
                    ))}
                  </div>
                  
                  {/* Quote */}
                  <blockquote className="text-base sm:text-lg md:text-xl leading-relaxed font-medium">
                    "{testimonial.quote}"
                  </blockquote>
                  
                  {/* Author Info */}
                  <div className="flex items-center gap-3 sm:gap-4 pt-4 border-t border-current/10">
                    <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl flex items-center justify-center font-black text-sm ${
                      testimonial.type === "company" 
                        ? "bg-primary text-white" 
                        : "bg-white/20 backdrop-blur-md text-white"
                    }`}>
                      {testimonial.image}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-sm sm:text-base truncate">
                        {testimonial.name}
                      </p>
                      <p className="text-xs opacity-70 font-medium uppercase tracking-wider truncate">
                        {testimonial.role} — {testimonial.company}
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}