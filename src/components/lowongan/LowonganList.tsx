// src/components/lowongan/LowonganList.tsx
'use client';

import { useState, useEffect, useCallback, useRef } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  Search,
  MapPin,
  Building2,
  Clock,
  Briefcase,
  ChevronRight,
  Loader2,
  Eye
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Lowongan {
  id: string;
  judul: string;
  tipe_pekerjaan: string;
  lokasi: string;
  gaji_minimal?: number;
  gaji_maksimal?: number;
  dibuat_pada: string;
  perusahaan?: {
    id: number;
    nama: string;
    logo?: string;
  };
  jumlah_pelamar?: number;
}

interface LowonganListProps {
  initialJobs: Lowongan[];
  totalJobs: number;
}

// Debounce hook
function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
}

export function LowonganList({ initialJobs, totalJobs }: LowonganListProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [lowongan, setLowongan] = useState<Lowongan[]>(initialJobs);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(initialJobs.length < totalJobs);
  const [page, setPage] = useState(1);
  
  const [searchInput, setSearchInput] = useState(searchParams.get("keyword") || "");
  const debouncedSearch = useDebounce(searchInput, 500);
  
  const [selectedTipe, setSelectedTipe] = useState<string[]>(() => {
    const tipe = searchParams.get("tipe");
    return tipe ? tipe.split(",") : [];
  });
  
  const loadMoreRef = useRef<HTMLDivElement>(null);
  const isFetchingRef = useRef(false);

  // Update URL when search or filters change
  const updateURL = useCallback(() => {
    const params = new URLSearchParams();
    if (debouncedSearch) params.set("keyword", debouncedSearch);
    if (selectedTipe.length > 0) params.set("tipe", selectedTipe.join(","));
    
    const newURL = `/lowongan${params.toString() ? `?${params.toString()}` : ""}`;
    router.replace(newURL, { scroll: false });
  }, [debouncedSearch, selectedTipe, router]);

  // Fetch jobs
  const fetchJobs = async (pageNum: number, isReset = false) => {
    if (isFetchingRef.current) return;
    
    try {
      isFetchingRef.current = true;
      
      if (isReset) {
        setLoading(true);
      } else {
        setLoadingMore(true);
      }

      const params = new URLSearchParams();
      params.set("page", pageNum.toString());
      params.set("limit", "10");
      params.set("is_active", "true");
      
      if (debouncedSearch) params.set("keyword", debouncedSearch);
      if (selectedTipe.length > 0) params.set("tipe", selectedTipe.join(","));
      
      const res = await fetch(`/api/lowongan?${params}`);
      const json = await res.json();
      
      if (json.success) {
        const newData = json.data || [];
        
        if (isReset) {
          setLowongan(newData);
          setPage(1);
        } else {
          setLowongan(prev => [...prev, ...newData]);
          setPage(prev => prev + 1);
        }
        
        const total = json.pagination?.total || 0;
        const currentTotal = isReset ? newData.length : lowongan.length + newData.length;
        setHasMore(currentTotal < total);
      }
    } catch (error) {
      console.error("Fetch error:", error);
    } finally {
      isFetchingRef.current = false;
      setLoading(false);
      setLoadingMore(false);
    }
  };

  // Reset and fetch when filters change
  useEffect(() => {
    fetchJobs(1, true);
  }, [debouncedSearch, selectedTipe]);

  // Update URL when filters change
  useEffect(() => {
    updateURL();
  }, [debouncedSearch, selectedTipe, updateURL]);

  // Infinite scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loadingMore && !isFetchingRef.current) {
          fetchJobs(page + 1, false);
        }
      },
      { threshold: 0.1, rootMargin: "100px" }
    );
    
    if (loadMoreRef.current) {
      observer.observe(loadMoreRef.current);
    }
    
    return () => observer.disconnect();
  }, [hasMore, loadingMore, page]);

  // Format functions
  const formatSalary = (min?: number, max?: number) => {
    if (!min && !max) return null;
    if (min && max) return `Rp ${min.toLocaleString()} - ${max.toLocaleString()}`;
    if (min) return `Rp ${min.toLocaleString()}+`;
    if (max) return `Up to Rp ${max.toLocaleString()}`;
    return null;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffDays = Math.ceil(Math.abs(now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return "Hari ini";
    if (diffDays === 1) return "Kemarin";
    if (diffDays < 7) return `${diffDays} hari yang lalu`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} minggu yang lalu`;
    return `${Math.floor(diffDays / 30)} bulan yang lalu`;
  };

  const getJobTypeClass = (type: string) => {
    const classes: Record<string, string> = {
      FULLTIME: 'bg-green-100 text-green-700',
      PARTTIME: 'bg-blue-100 text-blue-700',
      MAGANG: 'bg-purple-100 text-purple-700',
      KONTRAK: 'bg-orange-100 text-orange-700',
      FREELANCE: 'bg-yellow-100 text-yellow-700'
    };
    return classes[type] || 'bg-gray-100 text-gray-700';
  };

  const getJobTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      FULLTIME: 'Full Time',
      PARTTIME: 'Part Time',
      MAGANG: 'Magang',
      KONTRAK: 'Kontrak',
      FREELANCE: 'Freelance'
    };
    return labels[type] || type;
  };

  if (loading && lowongan.length === 0) {
    return <JobListSkeleton />;
  }

  return (
    <div className="space-y-6">
      {/* Search Bar */}
      <div className="relative group">
        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors w-5 h-5 z-10" />
        <Input
          placeholder="Cari posisi atau perusahaan..."
          className="h-14 pl-16 pr-6 rounded-2xl border-slate-200 bg-white focus:ring-2 focus:ring-blue-600/20 transition-all text-base"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
        />
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">
          Menampilkan <span className="font-semibold text-slate-700">{lowongan.length}</span> dari{" "}
          <span className="font-semibold text-slate-700">{totalJobs}</span> lowongan
        </p>
      </div>

      {/* Job Listings */}
      <div className="space-y-4">
        {lowongan.map((job) => (
          <Link key={job.id} href={`/lowongan/${job.id}`}>
            <Card className="group border-none rounded-2xl p-6 shadow-sm hover:shadow-xl hover:shadow-blue-600/5 bg-white transition-all duration-300 cursor-pointer hover:-translate-y-1">
              <div className="flex flex-col md:flex-row gap-6">
                {/* Logo */}
                <div className="w-16 h-16 bg-linear-to-br from-blue-50 to-indigo-50 rounded-xl flex items-center justify-center font-black text-xl text-blue-600 shrink-0 group-hover:scale-110 transition-transform duration-300">
                  {job.perusahaan?.nama?.substring(0, 2).toUpperCase() || "??"}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <Badge className={`text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full ${getJobTypeClass(job.tipe_pekerjaan)}`}>
                      {getJobTypeLabel(job.tipe_pekerjaan)}
                    </Badge>
                    <span className="text-slate-400 text-[10px] font-semibold flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {formatDate(job.dibuat_pada)}
                    </span>
                    {job.jumlah_pelamar !== undefined && (
                      <span className="text-slate-400 text-[10px] font-semibold flex items-center gap-1">
                        <Eye className="w-3 h-3" />
                        {job.jumlah_pelamar} pelamar
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors line-clamp-1">
                    {job.judul}
                  </h3>

                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-slate-500 text-sm">
                    <div className="flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5" />
                      <span>{job.perusahaan?.nama || "Perusahaan Mitra"}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{job.lokasi || "Lokasi tersedia"}</span>
                    </div>
                    {formatSalary(job.gaji_minimal, job.gaji_maksimal) && (
                      <div className="flex items-center gap-1.5">
                        <Briefcase className="w-3.5 h-3.5" />
                        <span className="font-semibold text-green-600">
                          {formatSalary(job.gaji_minimal, job.gaji_maksimal)}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Arrow */}
                <div className="hidden md:flex items-center">
                  <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            </Card>
          </Link>
        ))}

        {/* Loading More Indicator */}
        {loadingMore && (
          <div className="flex justify-center py-8">
            <Loader2 className="w-6 h-6 text-blue-600 animate-spin" />
            <span className="ml-2 text-sm text-slate-500">Memuat lebih banyak...</span>
          </div>
        )}

        {/* Infinite Scroll Trigger */}
        <div ref={loadMoreRef} className="h-4" />

        {/* End of Results */}
        {!hasMore && lowongan.length > 0 && lowongan.length === totalJobs && (
          <div className="text-center py-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-full">
              <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className="text-sm text-slate-500">
                Menampilkan semua {totalJobs} lowongan
              </span>
            </div>
          </div>
        )}

        {/* Empty State */}
        {!loading && lowongan.length === 0 && (
          <div className="py-20 text-center bg-white rounded-2xl border-2 border-dashed border-slate-200">
            <div className="max-w-md mx-auto">
              <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="w-10 h-10 text-slate-400" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">
                Tidak Ada Lowongan Ditemukan
              </h3>
              <p className="text-slate-500">
                {searchInput || selectedTipe.length > 0
                  ? "Coba gunakan kata kunci atau filter yang berbeda"
                  : "Belum ada lowongan tersedia saat ini. Silakan cek kembali nanti."}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function JobListSkeleton() {
  return (
    <div className="space-y-6">
      <div className="h-14 bg-white rounded-2xl animate-pulse" />
      <div className="space-y-4">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="bg-white rounded-2xl p-6 animate-pulse">
            <div className="flex gap-6">
              <div className="w-16 h-16 bg-slate-200 rounded-xl" />
              <div className="flex-1 space-y-3">
                <div className="flex gap-3">
                  <div className="h-5 w-20 bg-slate-200 rounded-full" />
                  <div className="h-5 w-24 bg-slate-200 rounded-full" />
                </div>
                <div className="h-7 w-3/4 bg-slate-200 rounded-lg" />
                <div className="flex gap-4">
                  <div className="h-4 w-32 bg-slate-200 rounded" />
                  <div className="h-4 w-28 bg-slate-200 rounded" />
                  <div className="h-4 w-36 bg-slate-200 rounded" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}