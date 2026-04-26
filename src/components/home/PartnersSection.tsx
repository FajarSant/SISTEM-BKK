'use client';

import { motion } from "framer-motion";

interface PartnersSectionProps {
  partners: string[];
}

export function PartnersSection({ partners }: PartnersSectionProps) {
  return (
    <section className="py-16 border-b border-slate-100 bg-linear-to-b from-slate-50 to-white">
      <div className="container mx-auto px-6">
        <p className="text-center text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] mb-12">
          Telah Bekerja Sama Dengan
        </p>
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20">
          {partners.map((partner, i) => (
            <motion.span
              key={partner}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-base md:text-lg font-black tracking-tighter text-slate-400 hover:text-primary transition-all duration-300 cursor-default"
            >
              {partner}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}