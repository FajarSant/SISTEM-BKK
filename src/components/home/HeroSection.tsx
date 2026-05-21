// src/components/home/HeroSection.tsx
"use client";

import Link from "next/link";
import { motion, Variants } from "framer-motion";
import { Sparkles, ArrowRight, Building2, Users, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks/useAuth";
import Image from "next/image";

interface HeroSectionProps {
  statsData: Array<{
    label: string;
    value: string;
    icon: string;
    color: string;
  }>;
}

// Map icon strings to components
const iconMap = {
  building2: Building2,
  users: Users,
  award: Award,
};

// Animation variants untuk muncul dari bawah
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.25, 0.1, 0.25, 1]
    }
  }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { 
      staggerChildren: 0.15,
      delayChildren: 0.2
    },
  },
};

const statsStaggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { 
      staggerChildren: 0.1,
      delayChildren: 0.5
    },
  },
};

export function HeroSection({ statsData }: HeroSectionProps) {
  const { user } = useAuth();

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* BACKGROUND IMAGE */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero_career_smk.png"
          alt="Hero BKK SMK"
          fill
          priority
          sizes="100vw"
          quality={85}
          className="object-cover"
          onError={(e) => {
            console.error("Hero image failed to load");
            e.currentTarget.style.display = "none";
          }}
        />

        {/* OVERLAY GRADIENT */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/70 to-slate-900/40" />
        <div className="absolute inset-0 bg-grid-white/[0.03] bg-[size:60px_60px]" />
      </div>

      {/* floating glow - optimized for mobile */}
      <div className="absolute top-1/4 -right-1/4 w-96 h-96 bg-primary/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/3 -left-1/4 w-96 h-96 bg-blue-500/20 blur-[120px] rounded-full pointer-events-none" />

      {/* CONTENT */}
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="max-w-4xl mx-auto text-center lg:text-left"
        >
          {/* badge */}
          <motion.div variants={fadeInUp}>
            <Badge className="mb-6 px-5 py-2 bg-white/10 text-white border border-white/20 backdrop-blur-xl rounded-full">
              <Sparkles className="w-4 h-4 mr-2 text-yellow-300" />
              <span className="text-sm">Platform Karir SMK Modern</span>
            </Badge>
          </motion.div>

          {/* title */}
          <motion.h1 
            variants={fadeInUp}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight"
          >
            Bangun Karir{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">
              Masa Depan
            </span>{" "}
            Lebih Cepat
          </motion.h1>

          {/* subtitle */}
          <motion.p 
            variants={fadeInUp}
            className="mt-6 text-base sm:text-lg text-slate-200 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
          >
            Platform BKK SMK yang menghubungkan siswa, alumni, dan perusahaan
            dalam satu ekosistem karir digital modern.
          </motion.p>

          {/* buttons */}
          <motion.div 
            variants={fadeInUp}
            className="flex flex-col sm:flex-row gap-4 mt-10 justify-center lg:justify-start"
          >
            {!user ? (
              <>
                <Button
                  size="lg"
                  className="h-14 px-8 rounded-2xl font-bold bg-primary hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
                  
                >
                  <Link href="/login" className="flex items-center gap-2">
                    Masuk
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                  className="h-14 px-8 rounded-2xl bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20 hover:scale-105 transition-all duration-300"
                  
                >
                  <Link href="/register">Daftar Gratis</Link>
                </Button>
              </>
            ) : (
              <>
                <Button
                  size="lg"
                  className="h-14 px-8 rounded-2xl font-bold bg-primary hover:scale-105 transition-all duration-300"
                  
                >
                  <Link href="/admin/dashboard">Dashboard</Link>
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                  className="h-14 px-8 rounded-2xl bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20 hover:scale-105 transition-all duration-300"
                  
                >
                  <Link href="/lowongan">Cari Lowongan</Link>
                </Button>
              </>
            )}
          </motion.div>

          {/* stats - dengan icon yang tampil dan animasi dari bawah */}
          <motion.div
            className="grid grid-cols-3 gap-4 sm:gap-6 mt-16 pt-8 border-t border-white/10"
            variants={statsStaggerContainer}
            initial="hidden"
            animate="visible"
          >
            {statsData && statsData.map((stat, i) => {
              const IconComponent = iconMap[stat.icon as keyof typeof iconMap];
              return (
                <motion.div
                  key={i}
                  variants={fadeInUp}
                  className="text-center"
                >
                  <div className="flex flex-col items-center gap-2">
                    <div className="p-2 rounded-xl bg-white/10 backdrop-blur-sm">
                      {IconComponent && (
                        <IconComponent className={`w-5 h-5 sm:w-6 sm:h-6 ${stat.color}`} />
                      )}
                    </div>
                    <div>
                      <div className="text-xl sm:text-2xl md:text-3xl font-black text-white">
                        {stat.value}
                      </div>
                      <div className="text-xs sm:text-sm text-slate-300 uppercase tracking-wider mt-1 font-medium">
                        {stat.label}
                      </div>
                    </div>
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