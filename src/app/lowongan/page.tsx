'use client';

import { useState, useEffect } from "react";
import {
  Search,
  MapPin,
  Filter,
  Building2,
  Sparkles,
  Clock,
  Briefcase,
  ChevronRight
} from "lucide-react";
import Link from "next/link";

import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { motion, AnimatePresence, Variants } from "framer-motion";
import Navbar from "@/components/Navbar";

// --- Framer Motion Variants dengan Tipe Data yang Benar ---
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15
    }
  },
  exit: {
    opacity: 0,
    scale: 0.9,
    transition: { duration: 0.2 }
  }
};

interface Lowongan {
  id: string;
  judul: string;
  jenis: string;
  lokasi: string;
  gaji_min?: number;
  created_at: string;
  perusahaan?: {
    nama: string;
  };
}

export default function LowonganPage() {
  const [lowongan, setLowongan] = useState<Lowongan[]>([]);
  const [loading, setLoading] = useState(true);

  // State untuk Debounce
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [filterJenis, setFilterJenis] = useState<string[]>([]);

  // Implementasi Debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, 500);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/lowongan');
      const json = await res.json();
      if (json.success) {
        setLowongan(json.data || []);
      }
    } catch (error) {
      console.error("Fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  const toggleJenis = (type: string) => {
    setFilterJenis(prev =>
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    );
  };

  const filteredData = lowongan.filter((item) =>
    (item.judul.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
      item.perusahaan?.nama?.toLowerCase().includes(debouncedSearch.toLowerCase())) &&
    (filterJenis.length === 0 || filterJenis.includes(item.jenis))
  );

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <Navbar />

      {/* Hero Header */}
      <section className="bg-white border-b relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-500/5 blur-3xl"></div>
        <div className="container mx-auto px-6 py-16 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="mb-4 py-1.5 px-4 bg-blue-600/5 text-blue-600 border-none font-black uppercase tracking-widest text-[10px] rounded-full">
              <Sparkles className="w-3 h-3 mr-2" />
              Eksplorasi Karir SMK
            </Badge>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-4 text-slate-900 leading-tight">
              Temukan Peluang <span className="text-blue-600 italic">Terbaikmu</span>
            </h1>
            <p className="text-slate-500 max-w-xl font-medium leading-relaxed">
              Mulai karir profesionalmu bersama ratusan mitra industri terpercaya yang siap menyerap talenta terbaik lulusan SMK.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-4 gap-10">

          {/* Filters Sidebar */}
          <aside className="lg:col-span-1">
            <Card className="rounded-[2rem] border-none shadow-sm bg-white sticky top-24 overflow-hidden">
              <CardHeader className="p-6 border-b border-slate-50">
                <CardTitle className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                  <Filter className="w-4 h-4" /> Filter Pencarian
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-8">
                <div className="space-y-4">
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-900">Tipe Pekerjaan</h4>
                  <div className="space-y-3">
                    {['FULLTIME', 'PARTTIME', 'INTERNSHIP', 'CONTRACT'].map((type) => (
                      <div
                        key={type}
                        className="flex items-center group cursor-pointer"
                        onClick={() => toggleJenis(type)}
                      >
                        <Checkbox
                          id={type}
                          checked={filterJenis.includes(type)}
                          className="w-4 h-4 rounded-lg border-slate-200"
                        />
                        <label className="ml-3 text-sm font-bold text-slate-500 group-hover:text-blue-600 transition-colors cursor-pointer uppercase tracking-tight">
                          {type}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4 pt-4">
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-900">Wilayah</h4>
                  <Select>
                    <SelectTrigger className="w-full bg-slate-50 border-none rounded-2xl font-bold text-xs h-14 px-4">
                      <SelectValue placeholder="Pilih Lokasi" />
                    </SelectTrigger>
                    <SelectContent className="rounded-2xl border-slate-100 shadow-2xl">
                      <SelectItem value="nasional">Seluruh Indonesia</SelectItem>
                      <SelectItem value="jakarta">Jakarta Raya</SelectItem>
                      <SelectItem value="jabar">Jawa Barat</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </aside>

          {/* Main Content Area */}
          <main className="lg:col-span-3 space-y-8">
            {/* Search Bar with Loading Indicator */}
            <div className="relative group">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors w-5 h-5 z-10" />
              <Input
                placeholder="Cari posisi atau perusahaan..."
                className="h-16 pl-16 pr-12 rounded-2xl border-none bg-white shadow-sm focus-visible:ring-blue-600/20 text-lg font-medium"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              {searchTerm !== debouncedSearch && (
                <div className="absolute right-6 top-1/2 -translate-y-1/2">
                  <div className="w-4 h-4 border-2 border-blue-600/20 border-t-blue-600 rounded-full animate-spin"></div>
                </div>
              )}
            </div>

            {/* List Results */}
            <motion.div
              className="grid gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {loading ? (
                Array.from({ length: 4 }).map((_, i) => (
                  <Card key={i} className="border-none rounded-[2.5rem] p-8 shadow-sm bg-white animate-pulse">
                    <div className="flex flex-col md:flex-row gap-8 items-center">
                      <Skeleton className="w-20 h-20 rounded-2xl bg-slate-100 shrink-0" />
                      <div className="flex-1 space-y-3 w-full">
                        <Skeleton className="h-4 w-1/4 rounded-full bg-slate-100" />
                        <Skeleton className="h-8 w-3/4 rounded-xl bg-slate-100" />
                        <Skeleton className="h-4 w-1/2 rounded-lg bg-slate-100" />
                      </div>
                    </div>
                  </Card>
                ))
              ) : (
                <AnimatePresence mode="popLayout">
                  {filteredData.length > 0 ? (
                    filteredData.map((job) => (
                      <motion.div
                        key={job.id}
                        variants={itemVariants}
                        layout
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                      >
                        <Link href={`/lowongan/${job.id}`}>
                          <Card className="group border-none rounded-[2.5rem] p-8 shadow-sm hover:shadow-2xl hover:shadow-blue-600/5 bg-white transition-all duration-500 relative overflow-hidden border border-transparent hover:border-blue-600/10">
                            <div className="flex flex-col md:flex-row gap-8 items-center relative z-10">
                              <div className="w-20 h-20 bg-slate-50 rounded-2xl flex items-center justify-center font-black text-2xl text-blue-600 shrink-0 group-hover:scale-110 transition-transform duration-500 border border-slate-100">
                                {job.perusahaan?.nama?.substring(0, 2).toUpperCase()}
                              </div>

                              <div className="flex-1 min-w-0 space-y-4">
                                <div className="flex items-center gap-3">
                                  <Badge className="bg-blue-600/5 text-blue-600 border-none font-black uppercase tracking-widest text-[9px] py-1.5 px-4 rounded-full">
                                    {job.jenis}
                                  </Badge>
                                  <span className="text-slate-400 text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5">
                                    <Clock className="w-3.5 h-3.5" />
                                    {new Date(job.created_at).toLocaleDateString('id-ID')}
                                  </span>
                                </div>

                                <h3 className="text-2xl font-black text-slate-900 truncate group-hover:text-blue-600 transition-colors duration-300 tracking-tight">
                                  {job.judul}
                                </h3>

                                <div className="flex flex-wrap items-center gap-x-8 gap-y-2 text-slate-500 font-bold text-xs uppercase tracking-widest">
                                  <div className="flex items-center gap-2">
                                    <Building2 className="w-4 h-4 text-blue-600/40" />
                                    {job.perusahaan?.nama}
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <MapPin className="w-4 h-4 text-blue-600/40" />
                                    {job.lokasi}
                                  </div>
                                  {job.gaji_min && (
                                    <div className="flex items-center gap-2 text-emerald-600">
                                      <Briefcase className="w-4 h-4" />
                                      Rp {job.gaji_min.toLocaleString()}
                                    </div>
                                  )}
                                </div>
                              </div>

                              <div className="hidden md:flex items-center gap-2 text-blue-600 font-black uppercase tracking-widest text-[10px] group-hover:translate-x-2 transition-transform">
                                Detail <ChevronRight className="w-5 h-5" />
                              </div>
                            </div>
                          </Card>
                        </Link>
                      </motion.div>
                    ))
                  ) : (
                    <motion.div
                      variants={itemVariants}
                      className="p-20 rounded-[3rem] border-2 border-dashed border-slate-100 text-center bg-white"
                    >
                      <Search className="w-12 h-12 text-slate-200 mx-auto mb-6" />
                      <h4 className="text-2xl font-black text-slate-900 mb-2">Hasil Tidak Ditemukan</h4>
                      <p className="text-slate-500 font-medium">Coba gunakan kata kunci pencarian yang berbeda.</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
            </motion.div>
          </main>
        </div>
      </div>
    </div>
  );
}