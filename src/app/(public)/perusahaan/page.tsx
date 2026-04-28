"use client";

import { useState, useEffect } from "react";
import { MapPin, Search, ArrowRight, Briefcase, Sparkles } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence, Variants } from "framer-motion";

import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import Navbar from "@/components/Navbar";
import { Footer } from "@/components/home/Footer";

interface Perusahaan {
  id: string;
  nama: string;
  alamat: string;
  deskripsi?: string;
  total_lowongan: number;
}

export default function PerusahaanPage() {
  const [companies, setCompanies] = useState<Perusahaan[]>([]);
  const [loading, setLoading] = useState(true);

  // State untuk input teks dan hasil debounce
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  // --- Logic Debounce ---
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500); // Delay 500ms agar tidak membebani filter saat mengetik cepat

    return () => clearTimeout(handler);
  }, [search]);

  useEffect(() => {
    fetchCompanies();
  }, []);

  const fetchCompanies = async () => {
    try {
      const res = await fetch("/api/perusahaan");
      const json = await res.json();
      if (json.success) {
        setCompanies(json.data);
      }
    } catch (error) {
      console.error("Fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredCompanies = companies.filter(
    (c) =>
      c.nama.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
      (c.deskripsi || "").toLowerCase().includes(debouncedSearch.toLowerCase()),
  );

  // --- Variants Animasi (Fix TypeScript Error) ---
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1, // Muncul satu per satu
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
    exit: {
      opacity: 0,
      scale: 0.95,
      transition: { duration: 0.2 },
    },
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <Navbar />

      {/* Header Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-white/10 blur-3xl rounded-full"></div>
        <div className="absolute bottom-0 left-0 w-1/4 h-1/2 bg-blue-400/20 blur-3xl rounded-full"></div>

        <div className="container mx-auto px-6 py-20 md:py-28 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <Badge
                variant="outline"
                className="py-1.5 px-4 border-white/30 text-white bg-white/10 font-black uppercase tracking-widest text-[10px] rounded-full backdrop-blur-sm"
              >
                <Sparkles className="w-3.5 h-3.5 mr-2 text-yellow-300" />
                Update Lowongan Setiap Hari
              </Badge>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white mb-6">
              Temukan Karir Impianmu
              <span className="block text-blue-200 mt-2">Bersama BKK SMK</span>
            </h1>

            <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto mb-10 font-medium leading-relaxed">
              Ribuan lowongan dari perusahaan terpercaya siap membantu Anda
              memulai karir profesional setelah lulus SMK.
            </p>

            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                href="#lowongan"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-blue-600 rounded-xl font-semibold hover:shadow-lg transition-all hover:scale-105"
              >
                Lihat Lowongan
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/perusahaan"
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-700 text-white rounded-xl font-semibold hover:bg-blue-800 transition-all"
              >
                Lihat Perusahaan
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg
            viewBox="0 0 1440 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0 32L48 42.7C96 53.3 192 74.7 288 80C384 85.3 480 74.7 576 64C672 53.3 768 42.7 864 48C960 53.3 1056 74.7 1152 80C1248 85.3 1344 74.7 1392 69.3L1440 64V120H1392C1344 120 1248 120 1152 120C1056 120 960 120 864 120C768 120 672 120 576 120C480 120 384 120 288 120C192 120 96 120 48 120H0V32Z"
              fill="#F8FAFC"
            />
          </svg>
        </div>
      </section>

      <div className="container mx-auto px-6 py-12">
        {/* Search Bar */}
        <div className="max-w-2xl mb-12 relative group">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors w-5 h-5 z-10" />
          <Input
            placeholder="Cari nama perusahaan atau bidang industri..."
            className="h-16 pl-16 pr-6 rounded-4xl border-none shadow-xl shadow-slate-200/40 bg-white text-lg font-medium focus-visible:ring-2 focus-visible:ring-primary/20"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Grid Area */}
        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 6 }).map((_, i) => (
              <Card
                key={i}
                className="border-none rounded-[2.5rem] p-8 shadow-sm bg-white overflow-hidden"
              >
                <div className="flex gap-6 items-start mb-8">
                  <Skeleton className="w-16 h-16 rounded-2xl shrink-0" />
                  <div className="space-y-3 flex-1 pt-1">
                    <Skeleton className="h-6 w-3/4 rounded-lg" />
                    <Skeleton className="h-3 w-1/2 rounded-full" />
                  </div>
                </div>
                <div className="space-y-3 mb-8">
                  <Skeleton className="h-4 w-full rounded-full" />
                  <Skeleton className="h-4 w-2/3 rounded-full" />
                </div>
                <div className="pt-6 border-t flex justify-between items-center">
                  <Skeleton className="w-24 h-8 rounded-lg" />
                  <Skeleton className="w-10 h-10 rounded-full" />
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredCompanies.length > 0 ? (
                filteredCompanies.map((company) => (
                  <motion.div
                    key={company.id}
                    variants={itemVariants}
                    layout // Animasi perpindahan posisi saat filter aktif
                  >
                    <Card className="group border-none rounded-[2.5rem] p-8 bg-white hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 relative overflow-hidden h-full">
                      <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full blur-2xl -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-700"></div>

                      <CardContent className="p-0 space-y-6 relative z-10">
                        <div className="flex gap-6 items-start">
                          <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center font-black text-2xl text-primary shrink-0 group-hover:scale-110 transition-transform duration-500 shadow-inner border border-slate-100">
                            {company.nama.substring(0, 2).toUpperCase()}
                          </div>
                          <div className="min-w-0">
                            <h3 className="text-xl font-black text-slate-900 truncate group-hover:text-primary transition-colors duration-300 tracking-tight">
                              {company.nama}
                            </h3>
                            <div className="flex items-center gap-2 mt-1 text-slate-400 font-bold text-[10px] uppercase tracking-widest">
                              <MapPin className="w-3 h-3 text-primary/60" />
                              {company.alamat.split(",")[0]}
                            </div>
                          </div>
                        </div>

                        <p className="text-sm text-slate-500 font-medium line-clamp-3 leading-relaxed">
                          {company.deskripsi ||
                            "Kami adalah perusahaan mitra BKK SMK yang berkomitmen mendukung kemajuan pendidikan vokasi di Indonesia."}
                        </p>

                        <div className="pt-6 border-t border-slate-50 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="bg-emerald-50 p-2 rounded-lg">
                              <Briefcase className="w-4 h-4 text-emerald-600" />
                            </div>
                            <div>
                              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">
                                Lowongan Aktif
                              </p>
                              <p className="text-sm font-black text-slate-900">
                                {company.total_lowongan || 0} Tersedia
                              </p>
                            </div>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="rounded-full hover:bg-primary/5 hover:text-primary transition-all group/btn"
                          >
                            <Link href={`/perusahaan/${company.id}`}>
                              <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                            </Link>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="col-span-full py-20 text-center"
                >
                  <div className="bg-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                    <Search className="w-8 h-8 text-slate-200" />
                  </div>
                  <h3 className="text-xl font-black text-slate-900">
                    Tidak Ada Perusahaan
                  </h3>
                  <p className="text-slate-500 font-medium">
                    Coba gunakan kata kunci pencarian lainnya.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
      <Footer />
    </div>
  );
}
