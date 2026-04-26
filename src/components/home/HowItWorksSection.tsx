'use client';

import { motion } from "framer-motion";
import { Users, FileText, Search, UserCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const icons = {
  Users,
  FileText,
  Search,
  UserCheck,
};

interface Step {
  step: string;
  title: string;
  desc: string;
}

interface HowItWorksSectionProps {
  steps: Step[];
}

export function HowItWorksSection({ steps }: HowItWorksSectionProps) {
  const stepIcons = [Users, FileText, Search, UserCheck];

  return (
    <section className="py-24 bg-white border-b border-slate-100">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <Badge variant="secondary" className="mx-auto w-fit px-4 py-1.5 text-[10px] font-black uppercase tracking-widest">
            Panduan
          </Badge>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-transparent bg-clip-text bg-linear-to-r from-slate-900 to-slate-600">
            Bagaimana Cara Memulai?
          </h2>
          <p className="text-slate-500 text-lg">4 langkah mudah menuju karir impianmu</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((item, i) => {
            const Icon = stepIcons[i];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group text-center"
              >
                <div className="relative mb-6 inline-block">
                  <div className="w-24 h-24 bg-linear-to-br from-primary/10 to-primary/5 rounded-2xl flex items-center justify-center text-primary shadow-sm group-hover:bg-primary group-hover:text-white transition-all duration-300 mx-auto">
                    <Icon className="w-10 h-10" />
                  </div>
                  <div className="absolute -top-3 -right-3 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-black text-sm shadow-lg">
                    {item.step}
                  </div>
                </div>
                <h4 className="text-xl font-bold mb-3 text-slate-900">{item.title}</h4>
                <p className="text-slate-500 leading-relaxed max-w-xs mx-auto">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}