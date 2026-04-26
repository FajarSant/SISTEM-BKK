'use client';

import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks/useAuth";

interface HeroSectionProps {
  statsData: Array<{
    label: string;
    value: string;
    icon: any;
    color: string;
  }>;
}

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

export function HeroSection({ statsData }: HeroSectionProps) {
  const { user } = useAuth();

  return (
    <section className="relative min-h-150 lg:min-h-175 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-linear-to-r from-slate-900 via-slate-900/80 to-slate-900/40 z-10" />
        <div className="absolute inset-0 bg-linear-to-t from-black/50 to-transparent z-10" />
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-size-[60px_60px] z-10" />
        <div className="absolute top-0 right-0 w-125 h-125 bg-primary/30 rounded-full blur-[100px] opacity-30" />
        <div className="absolute bottom-0 left-0 w-125 h-125 bg-blue-500/20 rounded-full blur-[100px] opacity-30" />
      </div>

      <div className="container mx-auto px-6 py-24 lg:py-32 relative z-20">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <Badge
            variant="outline"
            className="mb-6 py-2 px-5 border-primary/30 text-primary bg-primary/10 backdrop-blur-sm font-black uppercase tracking-widest text-[11px] rounded-full hover:bg-primary/20 transition-all"
          >
            <Sparkles className="w-3.5 h-3.5 mr-2" />
            Platform Karir #1 Indonesia
          </Badge>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-tight mb-6 text-white">
            Jembatan Karir{" "}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-blue-400">
              Terbaik
            </span>
            <br />
            Untuk Generasi SMK
          </h1>

          <p className="text-lg md:text-xl text-slate-200 max-w-2xl leading-relaxed font-medium mb-12">
            Platform resmi BKK SMK yang menghubungkan talenta muda berbakat
            dengan ribuan peluang kerja dari perusahaan mitra terpercaya.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            {!user ? (
              <>
                <Button asChild size="lg" className="h-14 px-8 rounded-2xl font-bold shadow-2xl shadow-primary/30 transition-all hover:scale-105 bg-primary hover:bg-primary/90 group">
                  <Link href="/login" className="gap-2">
                    Masuk
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="h-14 px-8 rounded-2xl font-bold bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-white/20 hover:scale-105 transition-all">
                  <Link href="/register">Daftar Sekarang</Link>
                </Button>
              </>
            ) : (
              <>
                <Button asChild size="lg" className="h-14 px-8 rounded-2xl font-bold shadow-2xl shadow-primary/30 transition-all hover:scale-105 bg-primary hover:bg-primary/90 group">
                  <Link href="/dashboard" className="gap-2">
                    Dashboard
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="h-14 px-8 rounded-2xl font-bold bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-white/20 hover:scale-105 transition-all">
                  <Link href="/lowongan">Lihat Lowongan</Link>
                </Button>
              </>
            )}
          </div>

          <motion.div
            className="grid grid-cols-3 gap-8 mt-16 pt-8 border-t border-white/10"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            {statsData.map((stat, index) => (
              <motion.div key={stat.label} variants={fadeInUp} className="text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-2">
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                  <div className="text-2xl md:text-3xl font-black text-white">{stat.value}</div>
                </div>
                <div className="text-xs text-slate-300 uppercase tracking-wider mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}