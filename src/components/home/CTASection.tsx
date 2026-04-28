'use client';

import { motion, Variants } from "framer-motion";
import Link from "next/link";
import { GraduationCap, Building2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import Swal from "sweetalert2";

export function CTASection() {
  const { user } = useAuth();

  const handleCtaClick = async (href: string, requireAuth: boolean = false) => {
    if (requireAuth && !user) {
      const result = await Swal.fire({
        title: "Perlu Login",
        text: "Anda harus login terlebih dahulu untuk mengakses halaman ini",
        icon: "info",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Login Sekarang",
        cancelButtonText: "Batal",
      });

      if (result.isConfirmed) {
        window.location.href = "/login";
      }
      return;
    }
    window.location.href = href;
  };

  // ✅ FIXED: Animation variants dengan tipe Variants dan easing yang benar
  const fadeInUpVariants: Variants = {
    hidden: { 
      opacity: 0, 
      y: 80,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.1, 0.25, 1], // Custom cubic-bezier untuk animasi super smooth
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

  // Animasi untuk efek hologram/glow
  const glowVariants: Variants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 1,
        delay: 0.3,
        ease: "easeOut"
      }
    }
  };

  return (
    <section className="py-24 bg-gradient-to-r from-slate-900 to-slate-800 overflow-hidden relative">
      {/* Background animated gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary/5 via-transparent to-transparent" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2, margin: "-50px" }}
        >
          {/* Alumni CTA */}
          <motion.div
            variants={fadeInUpVariants}
            whileHover={{ y: -8, transition: { duration: 0.3 } }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-primary/90 to-primary/80 p-10 text-white group shadow-2xl"
          >
            {/* Animated background effect */}
            <motion.div 
              variants={glowVariants}
              className="absolute -top-20 -right-20 w-64 h-64 bg-white/20 rounded-full blur-3xl"
            />
            <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
            
            <div className="relative z-10 space-y-6">
              <motion.div 
                whileHover={{ rotate: 5, scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-md"
              >
                <GraduationCap className="w-10 h-10" />
              </motion.div>
              
              <div className="space-y-3">
                <h3 className="text-3xl md:text-4xl font-black tracking-tight">Siap Memulai Karirmu?</h3>
                <p className="text-white/80 leading-relaxed max-w-sm">
                  Ribuan peluang kerja dari perusahaan mitra terbaik menantimu. Daftar sekarang dan raih masa depan gemilang.
                </p>
              </div>
              
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  size="lg"
                  variant="secondary"
                  className="rounded-xl font-bold group/btn shadow-lg w-full sm:w-auto"
                  onClick={() => handleCtaClick(user ? "/dashboard" : "/register")}
                >
                  {user ? "Go to Dashboard" : "Daftar Sebagai Alumni"}
                  <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                </Button>
              </motion.div>
            </div>
          </motion.div>

          {/* Company CTA */}
          <motion.div
            variants={fadeInUpVariants}
            whileHover={{ y: -8, transition: { duration: 0.3 } }}
            className="relative overflow-hidden rounded-3xl bg-white p-10 text-slate-900 group shadow-2xl"
          >
            {/* Animated background effect */}
            <motion.div 
              variants={glowVariants}
              className="absolute -bottom-20 -left-20 w-64 h-64 bg-primary/10 rounded-full blur-3xl"
            />
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
            
            <div className="relative z-10 space-y-6">
              <motion.div 
                whileHover={{ rotate: -5, scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center"
              >
                <Building2 className="w-10 h-10 text-primary" />
              </motion.div>
              
              <div className="space-y-3">
                <h3 className="text-3xl md:text-4xl font-black tracking-tight">Cari Talenta Terbaik?</h3>
                <p className="text-slate-600 leading-relaxed max-w-sm">
                  Dapatkan akses ke ribuan alumni SMK berkompetensi tinggi yang siap berkontribusi bagi perusahaan Anda.
                </p>
              </div>
              
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 rounded-xl font-bold group/btn shadow-lg w-full sm:w-auto"
                  onClick={() => handleCtaClick(user ? "/dashboard/post-job" : "/register?type=company", true)}
                >
                  Pasang Lowongan Sekarang
                  <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}