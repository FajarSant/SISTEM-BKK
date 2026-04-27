// src/components/home/HeroSection.tsx
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Users, Briefcase, Building } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks/useAuth";
import Image from "next/image";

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
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* 🌄 BACKGROUND IMAGE */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero_career_smk.png"
          alt="Hero BKK SMK"
          fill
          priority
          sizes="100vw"
          quality={75}
          className="object-cover scale-105"
          onError={(e) => {
            console.error("Hero image failed to load");
            e.currentTarget.style.display = "none";
          }}
        />

        {/* OVERLAY GRADIENT (IMPORTANT FOR READABILITY) */}
        <div className="absolute inset-0 bg-black/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/70 to-slate-900/40" />
        <div className="absolute inset-0 bg-grid-white/[0.03] bg-[size:60px_60px]" />
      </div>

      {/* floating glow */}
      <div className="absolute top-25 right-25 w-100 h-100 bg-primary/30 blur-[120px] rounded-full" />
      <div className="absolute bottom-39 left-30 w-100 h-100 bg-blue-500/20 blur-[120px] rounded-full" />

      {/* CONTENT */}
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          {/* badge */}
          <Badge className="mb-6 px-5 py-2 bg-white/10 text-white border border-white/20 backdrop-blur-xl rounded-full">
            <Sparkles className="w-4 h-4 mr-2 text-yellow-300" />
            Platform Karir SMK Modern
          </Badge>

          {/* title */}
          <h1 className="text-5xl md:text-7xl font-black text-white leading-tight">
            Bangun Karir{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">
              Masa Depan
            </span>{" "}
            Lebih Cepat
          </h1>

          {/* subtitle */}
          <p className="mt-6 text-lg text-slate-200 max-w-2xl leading-relaxed">
            Platform BKK SMK yang menghubungkan siswa, alumni, dan perusahaan
            dalam satu ekosistem karir digital modern.
          </p>

          {/* buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-10">
            {!user ? (
              <>
                <Button
                  size="lg"
                  className="h-14 px-8 rounded-2xl font-bold bg-primary hover:scale-105 transition"
                >
                  <Link href="/login" className="flex items-center gap-2">
                    Masuk
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                  className="h-14 px-8 rounded-2xl bg-white/10 border-white/20 text-white hover:bg-white/20"
                >
                  <Link href="/register">Daftar Gratis</Link>
                </Button>
              </>
            ) : (
              <>
                <Button
                  size="lg"
                  className="h-14 px-8 rounded-2xl font-bold bg-primary hover:scale-105 transition"
                >
                  <Link href="/dashboard">Dashboard</Link>
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                  className="h-14 px-8 rounded-2xl bg-white/10 border-white/20 text-white hover:bg-white/20"
                >
                  <Link href="/lowongan">Cari Lowongan</Link>
                </Button>
              </>
            )}
          </div>

          {/* stats */}
          <motion.div
            className="grid grid-cols-3 gap-6 mt-16 pt-8 border-t border-white/10"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            {statsData && statsData.map((stat, i) => {
              const IconComponent = stat.icon;
              return (
                <motion.div
                  key={i}
                  variants={fadeInUp}
                  className="text-center md:text-left"
                >
                  <div className="flex items-center justify-center md:justify-start gap-2">
                    {IconComponent && (
                      <IconComponent className={`w-5 h-5 ${stat.color}`} />
                    )}
                    <div className="text-2xl md:text-3xl font-black text-white">
                      {stat.value}
                    </div>
                  </div>
                  <div className="text-xs text-slate-300 uppercase tracking-wider mt-1">
                    {stat.label}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}