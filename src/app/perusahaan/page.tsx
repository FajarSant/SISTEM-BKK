'use client';

import { useState, useEffect } from "react";
import {
  MapPin,
  Search,
  ArrowRight,
  Briefcase,
  Sparkles
} from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence, Variants } from "framer-motion";

import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import Navbar from "@/components/Navbar";

interface Perusahaan {
  id: string;
  nama: string;
  alamat: string;
  deskripsi?: string;
  lowongan_count?: number;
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
      const res = await fetch('/api/perusahaan');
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

  const filteredCompanies = companies.filter(c =>
    c.nama.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
    (c.deskripsi || "").toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  // --- Variants Animasi (Fix TypeScript Error) ---
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1 // Muncul satu per satu
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    },
    exit: {
      opacity: 0,
      scale: 0.95,
      transition: { duration: 0.2 }
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <Navbar />

      {/* Header Section */}
      <section className="bg-white border-b relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/4 h-full bg-primary/5 blur-3xl"></div>
        <div className="container mx-auto px-6 py-20 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Badge variant="outline" className="mb-4 py-1.5 px-4 border-primary/20 text-primary bg-primary/5 font-black uppercase tracking-widest text-[10px] rounded-full">
              <Sparkles className="w-3.5 h-3.5 mr-2" />
              Mitra Industri BKK SMK
            </Badge>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-4xl md:text-6xl font-black tracking-tight mb-6 text-slate-900"
          >
            Eksplorasi Mitra <br />
            <span className="text-primary italic">Terpercaya Kami</span>
          </motion.h1>
          <p className="text-slate-500 max-w-2xl text-lg font-medium leading-relaxed">
            Bekerja sama dengan ratusan perusahaan terkemuka untuk memastikan lulusan SMK mendapatkan kesempatan karir terbaik di bidangnya.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-6 py-12">
        {/* Search Bar */}
        <div className="max-w-2xl mb-12 relative group">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors w-5 h-5 z-10" />
          <Input
            placeholder="Cari nama perusahaan atau bidang industri..."
            className="h-16 pl-16 pr-6 rounded-[2rem] border-none shadow-xl shadow-slate-200/40 bg-white text-lg font-medium focus-visible:ring-2 focus-visible:ring-primary/20"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Grid Area */}
        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 6 }).map((_, i) => (
              <Card key={i} className="border-none rounded-[2.5rem] p-8 shadow-sm bg-white overflow-hidden">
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
                              {company.alamat.split(',')[0]}
                            </div>
                          </div>
                        </div>

                        <p className="text-sm text-slate-500 font-medium line-clamp-3 leading-relaxed">
                          {company.deskripsi || "Kami adalah perusahaan mitra BKK SMK yang berkomitmen mendukung kemajuan pendidikan vokasi di Indonesia."}
                        </p>

                        <div className="pt-6 border-t border-slate-50 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="bg-emerald-50 p-2 rounded-lg">
                              <Briefcase className="w-4 h-4 text-emerald-600" />
                            </div>
                            <div>
                              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Lowongan Aktif</p>
                              <p className="text-sm font-black text-slate-900">{company.lowongan_count || 0} Tersedia</p>
                            </div>
                          </div>
                          <Button variant="ghost" size="icon" className="rounded-full hover:bg-primary/5 hover:text-primary transition-all group/btn" asChild>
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
                  <h3 className="text-xl font-black text-slate-900">Tidak Ada Perusahaan</h3>
                  <p className="text-slate-500 font-medium">Coba gunakan kata kunci pencarian lainnya.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </div>
  );
}