// src/app/(public)/perusahaan/[id]/page.tsx
'use client';

import { useState, useEffect } from "react";
import {
  MapPin,
  Briefcase,
  Mail,
  Phone,
  Globe,
  Building2,
  Calendar,
  Users,
  Award,
  Clock,
  CheckCircle,
  ExternalLink,
  ArrowLeft,
  Filter,
  Search,
  AlertCircle
} from "lucide-react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { motion, AnimatePresence, Variants } from "framer-motion";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import Navbar from "@/components/Navbar";
import { Footer } from "@/components/home/Footer";

// Types
interface Lowongan {
  id: string;
  judul: string;
  deskripsi_singkat?: string;
  lokasi: string;
  gaji_minimal?: number;
  gaji_maksimal?: number;
  tipe_pekerjaan: string;
  tanggal_berakhir?: string;
  is_active: boolean;
  dibuat_pada: string;
  sisa_hari?: number;
}

interface PerusahaanDetail {
  id: string;
  nama: string;
  logo?: string | null;
  alamat: string;
  email: string;
  telepon?: string;
  website?: string;
  deskripsi?: string;
  dibuat_pada: string;
  diperbarui_pada: string;
  statistik: {
    total_lowongan: number;
    lowongan_aktif: number;
    lowongan_expired: number;
  };
  lowongan: Lowongan[];
}

// Helper functions
function formatSalary(min?: number | null, max?: number | null): string {
  if (!min && !max) return "Rp Negotiable";
  if (min && max) return `Rp ${min.toLocaleString()} - ${max.toLocaleString()}`;
  if (min) return `Rp ${min.toLocaleString()}+`;
  if (max) return `Up to Rp ${max.toLocaleString()}`;
  return "Rp Negotiable";
}

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("id-ID", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function getJobTypeColor(type: string): string {
  const colors: Record<string, string> = {
    FULLTIME: "bg-emerald-100 text-emerald-700",
    PARTTIME: "bg-blue-100 text-blue-700",
    MAGANG: "bg-purple-100 text-purple-700",
    FREELANCE: "bg-rose-100 text-rose-700",
    KONTRAK: "bg-amber-100 text-amber-700",
  };
  return colors[type] || "bg-gray-100 text-gray-700";
}

function getJobTypeLabel(type: string): string {
  const labels: Record<string, string> = {
    FULLTIME: "Full Time",
    PARTTIME: "Part Time",
    MAGANG: "Magang",
    FREELANCE: "Freelance",
    KONTRAK: "Kontrak",
  };
  return labels[type] || type;
}

function getDaysRemaining(endDate?: string): number | null {
  if (!endDate) return null;
  const today = new Date();
  const end = new Date(endDate);
  const diffTime = end.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
}

// Animation Variants
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4 },
  },
};

const headerVariants: Variants = {
  hidden: { opacity: 0, y: -20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

// Loading Skeleton
function DetailSkeleton() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="animate-pulse">
          {/* Back button skeleton */}
          <div className="h-10 w-32 bg-slate-200 rounded-lg mb-6" />
          
          {/* Header skeleton */}
          <div className="bg-white rounded-2xl p-8 mb-8">
            <div className="flex flex-col md:flex-row gap-6 items-start">
              <Skeleton className="w-24 h-24 rounded-2xl" />
              <div className="flex-1">
                <Skeleton className="h-8 w-64 mb-3" />
                <Skeleton className="h-4 w-48 mb-2" />
                <Skeleton className="h-4 w-56" />
              </div>
            </div>
          </div>
          
          {/* Statistik skeleton */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-24 rounded-xl" />
            ))}
          </div>
          
          {/* Lowongan skeleton */}
          <div className="space-y-4">
            <Skeleton className="h-8 w-48" />
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-32 rounded-xl" />
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

// Lowongan Card Component
function LowonganCard({ lowongan }: { lowongan: Lowongan }) {
  const daysRemaining = getDaysRemaining(lowongan.tanggal_berakhir);
  const isExpired = daysRemaining !== null && daysRemaining < 0;
  const isUrgent = daysRemaining !== null && daysRemaining <= 7 && daysRemaining > 0;

  return (
    <Link href={`/lowongan/${lowongan.id}`}>
      <Card className="group hover:shadow-lg transition-all duration-300 border border-slate-100 hover:border-primary/20 cursor-pointer">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <Badge className={getJobTypeColor(lowongan.tipe_pekerjaan)}>
                  {getJobTypeLabel(lowongan.tipe_pekerjaan)}
                </Badge>
                {!lowongan.is_active && (
                  <Badge variant="destructive" className="gap-1">
                    <AlertCircle className="w-3 h-3" />
                    Ditutup
                  </Badge>
                )}
                {isExpired && lowongan.is_active && (
                  <Badge variant="destructive" className="gap-1">
                    <Clock className="w-3 h-3" />
                    Expired
                  </Badge>
                )}
                {isUrgent && lowongan.is_active && !isExpired && (
                  <Badge className="gap-1 bg-yellow-100 text-yellow-700">
                    <Clock className="w-3 h-3" />
                    Segera Berakhir
                  </Badge>
                )}
              </div>
              
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-primary transition-colors mb-2">
                {lowongan.judul}
              </h3>
              
              <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 mb-3">
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  {lowongan.lokasi || "Lokasi tidak disebutkan"}
                </div>
                <div className="flex items-center gap-1">
                  <Briefcase className="w-4 h-4" />
                  {formatSalary(lowongan.gaji_minimal, lowongan.gaji_maksimal)}
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  Diposting {formatDate(lowongan.dibuat_pada)}
                </div>
              </div>
              
              {lowongan.deskripsi_singkat && (
                <p className="text-sm text-slate-500 line-clamp-2">
                  {lowongan.deskripsi_singkat}
                </p>
              )}
            </div>
            
            <div className="flex items-center gap-2">
              <Button 
                variant="ghost" 
                size="sm" 
                className="rounded-full group/btn"
              >
                Lihat Detail
                <ExternalLink className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

// Main Page Component
export default function PerusahaanDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [perusahaan, setPerusahaan] = useState<PerusahaanDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchLowongan, setSearchLowongan] = useState("");
  const [filterTipe, setFilterTipe] = useState<string>("all");
  const [showOnlyActive, setShowOnlyActive] = useState(true);

  const perusahaanId = params.id as string;

  useEffect(() => {
    fetchPerusahaanDetail();
  }, [perusahaanId]);

  const fetchPerusahaanDetail = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const res = await fetch(`/api/perusahaan/${perusahaanId}`);
      const json = await res.json();
      
      if (json.success) {
        // Add sisa_hari to each lowongan
        const dataWithDays = {
          ...json.data,
          lowongan: json.data.lowongan.map((l: Lowongan) => ({
            ...l,
            sisa_hari: getDaysRemaining(l.tanggal_berakhir),
          })),
        };
        setPerusahaan(dataWithDays);
      } else {
        setError(json.message || "Gagal memuat data perusahaan");
      }
    } catch (error) {
      console.error("Fetch error:", error);
      setError("Terjadi kesalahan saat memuat data");
    } finally {
      setLoading(false);
    }
  };

  // Filter lowongan
  const filteredLowongan = perusahaan?.lowongan.filter((l) => {
    // Search filter
    const matchesSearch = l.judul.toLowerCase().includes(searchLowongan.toLowerCase());
    
    // Tipe filter
    const matchesTipe = filterTipe === "all" || l.tipe_pekerjaan === filterTipe;
    
    // Active filter
    const matchesActive = !showOnlyActive || l.is_active;
    
    return matchesSearch && matchesTipe && matchesActive;
  }) || [];

  // Get unique tipe pekerjaan for filter
  const uniqueTipe = [...new Set(perusahaan?.lowongan.map(l => l.tipe_pekerjaan) || [])];

  if (loading) {
    return <DetailSkeleton />;
  }

  if (error || !perusahaan) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navbar />
        <div className="container mx-auto px-4 py-20 text-center">
          <div className="bg-red-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <AlertCircle className="w-10 h-10 text-red-500" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900 mb-2">
            {error || "Perusahaan tidak ditemukan"}
          </h1>
          <p className="text-slate-500 mb-6">
            Perusahaan yang Anda cari mungkin telah dihapus atau tidak tersedia.
          </p>
          <Button onClick={() => router.back()} variant="outline" className="gap-2">
            <ArrowLeft className="w-4 h-4" />
            Kembali
          </Button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <main className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Back Button */}
        <motion.div
          variants={headerVariants}
          initial="hidden"
          animate="show"
        >
          <button
            onClick={() => router.back()}
            className="inline-flex items-center gap-2 text-slate-500 hover:text-primary transition-colors mb-6 group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            Kembali
          </button>
        </motion.div>

        {/* Header Section */}
        <motion.div
          variants={headerVariants}
          initial="hidden"
          animate="show"
          transition={{ delay: 0.1 }}
        >
          <Card className="rounded-2xl border shadow-sm overflow-hidden mb-8">
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row gap-6 items-start">
                {/* Logo */}
                <div className="w-24 h-24 bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl flex items-center justify-center font-black text-3xl text-primary shadow-sm border border-slate-100 shrink-0">
                  {perusahaan.logo ? (
                    <img
                      src={perusahaan.logo}
                      alt={perusahaan.nama}
                      className="w-full h-full object-cover rounded-2xl"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                        e.currentTarget.parentElement!.innerHTML = perusahaan.nama.substring(0, 2).toUpperCase();
                      }}
                    />
                  ) : (
                    perusahaan.nama.substring(0, 2).toUpperCase()
                  )}
                </div>

                {/* Info */}
                <div className="flex-1">
                  <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
                    {perusahaan.nama}
                  </h1>
                  
                  <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 mb-4">
                    {perusahaan.alamat && (
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {perusahaan.alamat.split(',')[0]}
                      </div>
                    )}
                    {perusahaan.email && (
                      <div className="flex items-center gap-1">
                        <Mail className="w-4 h-4" />
                        {perusahaan.email}
                      </div>
                    )}
                    {perusahaan.telepon && (
                      <div className="flex items-center gap-1">
                        <Phone className="w-4 h-4" />
                        {perusahaan.telepon}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {perusahaan.website && (
                      <a
                        href={perusahaan.website}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Button variant="outline" size="sm" className="gap-2">
                          <Globe className="w-4 h-4" />
                          Kunjungi Website
                        </Button>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Statistik Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          transition={{ delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          <Card className="rounded-xl border shadow-sm">
            <CardContent className="p-4 text-center">
              <Briefcase className="w-6 h-6 text-primary mx-auto mb-2" />
              <p className="text-2xl font-bold text-slate-900">{perusahaan.statistik.total_lowongan}</p>
              <p className="text-xs text-slate-500">Total Lowongan</p>
            </CardContent>
          </Card>
          
          <Card className="rounded-xl border shadow-sm">
            <CardContent className="p-4 text-center">
              <CheckCircle className="w-6 h-6 text-emerald-500 mx-auto mb-2" />
              <p className="text-2xl font-bold text-slate-900">{perusahaan.statistik.lowongan_aktif}</p>
              <p className="text-xs text-slate-500">Lowongan Aktif</p>
            </CardContent>
          </Card>
          
          <Card className="rounded-xl border shadow-sm">
            <CardContent className="p-4 text-center">
              <Building2 className="w-6 h-6 text-blue-500 mx-auto mb-2" />
              <p className="text-2xl font-bold text-slate-900">
                {uniqueTipe.length}
              </p>
              <p className="text-xs text-slate-500">Tipe Pekerjaan</p>
            </CardContent>
          </Card>
          
          <Card className="rounded-xl border shadow-sm">
            <CardContent className="p-4 text-center">
              <Calendar className="w-6 h-6 text-purple-500 mx-auto mb-2" />
              <p className="text-sm font-bold text-slate-900">
                {formatDate(perusahaan.dibuat_pada)}
              </p>
              <p className="text-xs text-slate-500">Bergabung Sejak</p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Deskripsi Perusahaan */}
        {perusahaan.deskripsi && (
          <motion.div
            variants={itemVariants}
            initial="hidden"
            animate="show"
            transition={{ delay: 0.3 }}
            className="mb-8"
          >
            <Card className="rounded-2xl border shadow-sm">
              <CardContent className="p-6">
                <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-primary" />
                  Tentang Perusahaan
                </h2>
                <p className="text-slate-600 leading-relaxed whitespace-pre-wrap">
                  {perusahaan.deskripsi}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Daftar Lowongan */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate="show"
          transition={{ delay: 0.4 }}
        >
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
            <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-primary" />
              Daftar Lowongan
              <Badge variant="secondary" className="ml-2">
                {filteredLowongan.length} Lowongan
              </Badge>
            </h2>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
              {/* Search Input */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <Input
                  placeholder="Cari lowongan..."
                  className="pl-9 w-full sm:w-48 h-9 text-sm"
                  value={searchLowongan}
                  onChange={(e) => setSearchLowongan(e.target.value)}
                />
              </div>

              {/* Tipe Filter */}
              <select
                className="px-3 py-1.5 text-sm border rounded-lg bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-primary/20"
                value={filterTipe}
                onChange={(e) => setFilterTipe(e.target.value)}
              >
                <option value="all">Semua Tipe</option>
                {uniqueTipe.map((tipe) => (
                  <option key={tipe} value={tipe}>
                    {getJobTypeLabel(tipe)}
                  </option>
                ))}
              </select>

              {/* Active Filter Toggle */}
              <label className="flex items-center gap-2 text-sm text-slate-600">
                <input
                  type="checkbox"
                  checked={showOnlyActive}
                  onChange={(e) => setShowOnlyActive(e.target.checked)}
                  className="rounded border-slate-300 text-primary focus:ring-primary/20"
                />
                Hanya tampilkan lowongan aktif
              </label>
            </div>
          </div>

          {/* Lowongan List */}
          {filteredLowongan.length > 0 ? (
            <div className="space-y-4">
              <AnimatePresence>
                {filteredLowongan.map((lowongan, index) => (
                  <motion.div
                    key={lowongan.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <LowonganCard lowongan={lowongan} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <Card className="rounded-2xl border shadow-sm">
              <CardContent className="p-12 text-center">
                <Briefcase className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  Tidak Ada Lowongan
                </h3>
                <p className="text-slate-500">
                  {perusahaan.statistik.total_lowongan === 0
                    ? "Perusahaan ini belum memiliki lowongan saat ini."
                    : "Tidak ada lowongan yang sesuai dengan filter yang dipilih."}
                </p>
                {(searchLowongan || filterTipe !== "all" || showOnlyActive) && (
                  <Button
                    variant="link"
                    onClick={() => {
                      setSearchLowongan("");
                      setFilterTipe("all");
                      setShowOnlyActive(false);
                    }}
                    className="mt-4"
                  >
                    Reset Filter
                  </Button>
                )}
              </CardContent>
            </Card>
          )}
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}