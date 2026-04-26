'use client';

import { motion } from "framer-motion";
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

  return (
    <section className="py-24 bg-linear-to-r from-slate-900 to-slate-800">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Alumni CTA */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl bg-linear-to-br from-primary to-primary/80 p-10 text-white group"
          >
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-500" />
            <div className="relative z-10 space-y-6">
              <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-md">
                <GraduationCap className="w-10 h-10" />
              </div>
              <div className="space-y-3">
                <h3 className="text-3xl md:text-4xl font-black tracking-tight">Siap Memulai Karirmu?</h3>
                <p className="text-white/80 leading-relaxed max-w-sm">
                  Ribuan peluang kerja dari perusahaan mitra terbaik menantimu. Daftar sekarang dan raih masa depan gemilang.
                </p>
              </div>
              <Button
                size="lg"
                variant="secondary"
                className="rounded-xl font-bold group/btn shadow-lg"
                onClick={() => handleCtaClick(user ? "/dashboard" : "/register")}
              >
                {user ? "Go to Dashboard" : "Daftar Sebagai Alumni"}
                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
              </Button>
            </div>
          </motion.div>

          {/* Company CTA */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl bg-white p-10 text-slate-900 group shadow-xl"
          >
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-500" />
            <div className="relative z-10 space-y-6">
              <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center">
                <Building2 className="w-10 h-10 text-primary" />
              </div>
              <div className="space-y-3">
                <h3 className="text-3xl md:text-4xl font-black tracking-tight">Cari Talenta Terbaik?</h3>
                <p className="text-slate-600 leading-relaxed max-w-sm">
                  Dapatkan akses ke ribuan alumni SMK berkompetensi tinggi yang siap berkontribusi bagi perusahaan Anda.
                </p>
              </div>
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 rounded-xl font-bold group/btn shadow-lg"
                onClick={() => handleCtaClick(user ? "/dashboard/post-job" : "/register?type=company", true)}
              >
                Pasang Lowongan Sekarang
                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}