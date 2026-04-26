// src/components/lowongan/LowonganHero.tsx
'use client';

import { Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function LowonganHero() {
  return (
    <section className="relative overflow-hidden bg-white border-b">
      <div className="absolute inset-0 bg-linear-to-r from-blue-600/5 via-transparent to-transparent" />
      <div className="absolute top-0 right-0 w-1/3 h-full bg-linear-to-b from-blue-500/5 to-purple-500/5 blur-3xl" />
      
      <div className="container mx-auto px-6 py-16 lg:py-20 relative z-10">
        <div className="max-w-3xl animate-fade-in-up">
          <Badge className="mb-4 py-1.5 px-4 bg-blue-600/5 text-blue-600 border-none font-black uppercase tracking-widest text-[10px] rounded-full">
            <Sparkles className="w-3 h-3 mr-2" />
            Eksplorasi Karir SMK
          </Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-4 text-slate-900 leading-tight">
            Temukan Peluang{" "}
            <span className="bg-linear-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Terbaikmu
            </span>
          </h1>
          <p className="text-lg text-slate-500 max-w-xl font-medium leading-relaxed">
            Mulai karir profesionalmu bersama ratusan mitra industri terpercaya 
            yang siap menyerap talenta terbaik lulusan SMK.
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.6s ease-out;
        }
      `}</style>
    </section>
  );
}