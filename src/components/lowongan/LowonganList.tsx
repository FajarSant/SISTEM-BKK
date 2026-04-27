// src/components/lowongan/LowonganList.tsx (dengan Zustand)
"use client";

import { useEffect, useCallback, useState } from "react";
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
  X,
  Filter,
  SlidersHorizontal,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { useLowonganStore } from "@/stores/lowonganStore";

interface LowonganListProps {
  initialJobs: Lowongan[];
  totalJobs: number;
}

interface Lowongan {
  id: string;
  judul: string;
  tipe_pekerjaan: string;
  lokasi: string;
  gaji_minimal?: number;
  gaji_maksimal?: number;
  dibuat_pada: string;
  perusahaan?: {
    id: string;
    nama: string;
    logo?: string;
  };
}

const JobCard = ({ job }: { job: Lowongan }) => {
  const formatSalary = (min?: number, max?: number) => {
    if (!min && !max) return null;
    if (min && max)
      return `Rp ${min.toLocaleString()} - ${max.toLocaleString()}`;
    if (min) return `Rp ${min.toLocaleString()}+`;
    return `Rp ${max?.toLocaleString()}`;
  };

  const formatDate = (dateString: string) => {
    const diffDays = Math.ceil(
      (Date.now() - new Date(dateString).getTime()) / (1000 * 60 * 60 * 24),
    );
    if (diffDays === 0) return "Hari ini";
    if (diffDays === 1) return "Kemarin";
    if (diffDays < 7) return `${diffDays} hari yang lalu`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} minggu yang lalu`;
    return `${Math.floor(diffDays / 30)} bulan yang lalu`;
  };

  const getJobTypeClass = (type: string) => {
    const classes: Record<string, string> = {
      FULLTIME: "bg-emerald-100 text-emerald-700",
      PARTTIME: "bg-blue-100 text-blue-700",
      MAGANG: "bg-purple-100 text-purple-700",
      KONTRAK: "bg-amber-100 text-amber-700",
      FREELANCE: "bg-rose-100 text-rose-700",
    };
    return classes[type] || "bg-gray-100 text-gray-700";
  };

  const getJobTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      FULLTIME: "Full Time",
      PARTTIME: "Part Time",
      MAGANG: "Magang",
      KONTRAK: "Kontrak",
      FREELANCE: "Freelance",
    };
    return labels[type] || type;
  };

  return (
    <Card className="group border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer">
      <div className="flex gap-6">
        <div className="w-16 h-16 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl flex items-center justify-center font-bold text-xl text-blue-600 shrink-0">
          {job.perusahaan?.nama?.substring(0, 2).toUpperCase() || "??"}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <Badge
              className={`text-[10px] font-bold px-3 py-1 rounded-full ${getJobTypeClass(job.tipe_pekerjaan)}`}
            >
              {getJobTypeLabel(job.tipe_pekerjaan)}
            </Badge>
            <span className="text-slate-400 text-xs flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {formatDate(job.dibuat_pada)}
            </span>
          </div>

          <h3 className="text-lg md:text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors line-clamp-1">
            {job.judul}
          </h3>

          <div className="flex flex-wrap gap-4 text-sm text-slate-500">
            <div className="flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5" />
              <span>{job.perusahaan?.nama || "Perusahaan"}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" />
              <span>{job.lokasi || "-"}</span>
            </div>
            {formatSalary(job.gaji_minimal, job.gaji_maksimal) && (
              <div className="flex items-center gap-1.5 text-emerald-600 font-semibold">
                <Briefcase className="w-3.5 h-3.5" />
                <span>{formatSalary(job.gaji_minimal, job.gaji_maksimal)}</span>
              </div>
            )}
          </div>
        </div>

        <ChevronRight className="hidden md:block w-5 h-5 text-slate-300 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
      </div>
    </Card>
  );
};

export function LowonganList({ initialJobs, totalJobs }: LowonganListProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Zustand store
  const {
    lowongan,
    total,
    loading,
    filters,
    setSearch,
    setTipePekerjaan,
    setLokasi,
    setPage,
    resetFilters,
    fetchLowongan,
  } = useLowonganStore();

  const [showMobileFilter, setShowMobileFilter] = useState(false);

  // Sync URL with store
  useEffect(() => {
    const search = searchParams.get("search") || "";
    const tipe = searchParams.get("tipe_pekerjaan") || "";
    const lokasi = searchParams.get("lokasi") || "";
    const page = searchParams.get("page")
      ? parseInt(searchParams.get("page")!)
      : 1;

    if (search !== filters.search) setSearch(search);
    if (tipe !== filters.tipePekerjaan) setTipePekerjaan(tipe);
    if (lokasi !== filters.lokasi) setLokasi(lokasi);
    if (page !== filters.page) setPage(page);
  }, [searchParams]);

  // Sync store with URL
  useEffect(() => {
    const params = new URLSearchParams();
    if (filters.search) params.set("search", filters.search);
    if (filters.tipePekerjaan)
      params.set("tipe_pekerjaan", filters.tipePekerjaan);
    if (filters.lokasi) params.set("lokasi", filters.lokasi);
    if (filters.page > 1) params.set("page", filters.page.toString());

    const newURL = `/lowongan${params.toString() ? `?${params.toString()}` : ""}`;
    router.replace(newURL, { scroll: false });
  }, [filters, router]);

  // Initial fetch
  useEffect(() => {
    if (lowongan.length === 0) {
      fetchLowongan();
    }
  }, []);

  const handlePageChange = (page: number) => {
    setPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const totalPages = Math.ceil(total / filters.limit);
  const hasActiveFilters =
    filters.search || filters.tipePekerjaan || filters.lokasi;

  // Job type options
  const jobTypes = [
    { value: "FULLTIME", label: "Full Time", icon: "💼" },
    { value: "PARTTIME", label: "Part Time", icon: "⏰" },
    { value: "MAGANG", label: "Magang", icon: "🎓" },
    { value: "KONTRAK", label: "Kontrak", icon: "📄" },
    { value: "FREELANCE", label: "Freelance", icon: "✨" },
  ];

  if (loading && lowongan.length === 0) {
    return <JobListSkeleton />;
  }

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
        <Input
          placeholder="Cari posisi, perusahaan, atau lokasi..."
          className="pl-12 pr-12 h-12 rounded-xl border-slate-200 bg-white focus:ring-2 focus:ring-blue-500/20"
          value={filters.search}
          onChange={(e) => {
            setSearch(e.target.value);
          }}
        />
        {filters.search && (
          <button
            onClick={() => setSearch("")}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-slate-100 rounded-full transition-colors"
          >
            <X className="w-4 h-4 text-slate-400" />
          </button>
        )}
      </div>

      {/* Filter Chips Desktop */}
      <div className="hidden md:flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-1 text-slate-500 text-sm">
          <Filter className="w-4 h-4" />
          <span>Filter:</span>
        </div>

        {jobTypes.map((type) => (
          <button
            key={type.value}
            onClick={() =>
              setTipePekerjaan(
                filters.tipePekerjaan === type.value ? "" : type.value,
              )
            }
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
              filters.tipePekerjaan === type.value
                ? "bg-blue-600 text-white shadow-sm"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            <span className="mr-1">{type.icon}</span>
            {type.label}
          </button>
        ))}

        <div className="relative">
          <input
            type="text"
            placeholder="Filter lokasi..."
            value={filters.lokasi}
            onChange={(e) => setLokasi(e.target.value)}
            className="px-3 py-1.5 rounded-full text-xs border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 w-32"
          />
        </div>

        {hasActiveFilters && (
          <button
            onClick={resetFilters}
            className="px-3 py-1.5 rounded-full text-xs font-medium bg-red-50 text-red-600 hover:bg-red-100 transition-all"
          >
            Reset All
          </button>
        )}
      </div>

      {/* Mobile Filter */}
      <div className="md:hidden flex gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowMobileFilter(!showMobileFilter)}
          className="w-full"
        >
          <SlidersHorizontal className="w-4 h-4 mr-2" />
          Filter
        </Button>
      </div>

      {showMobileFilter && (
        <div className="md:hidden bg-white rounded-xl p-4 space-y-3 border shadow-sm">
          <div className="flex justify-between items-center">
            <h4 className="font-semibold text-sm">Filter Pekerjaan</h4>
            <button onClick={resetFilters} className="text-xs text-red-500">
              Reset All
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {jobTypes.map((type) => (
              <button
                key={type.value}
                onClick={() =>
                  setTipePekerjaan(
                    filters.tipePekerjaan === type.value ? "" : type.value,
                  )
                }
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                  filters.tipePekerjaan === type.value
                    ? "bg-blue-600 text-white"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                {type.label}
              </button>
            ))}
          </div>
          <div>
            <input
              type="text"
              placeholder="Filter lokasi..."
              value={filters.lokasi}
              onChange={(e) => setLokasi(e.target.value)}
              className="w-full px-3 py-2 rounded-lg text-sm border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
          </div>
        </div>
      )}

      {/* Results Info */}
      <div className="flex items-center justify-between py-2 border-b border-slate-100">
        <p className="text-sm text-slate-500">
          {hasActiveFilters ? (
            <>
              Menampilkan{" "}
              <span className="font-semibold text-slate-900">
                {lowongan.length}
              </span>{" "}
              hasil
              {filters.tipePekerjaan && (
                <span className="inline-flex items-center ml-2 px-2 py-0.5 bg-blue-50 text-blue-700 rounded-full text-xs">
                  {
                    jobTypes.find((t) => t.value === filters.tipePekerjaan)
                      ?.label
                  }
                </span>
              )}
              {filters.lokasi && (
                <span className="inline-flex items-center ml-2 px-2 py-0.5 bg-blue-50 text-blue-700 rounded-full text-xs">
                  📍 {filters.lokasi}
                </span>
              )}
            </>
          ) : (
            <>
              Menampilkan{" "}
              <span className="font-semibold text-slate-900">
                {lowongan.length}
              </span>{" "}
              dari <span className="font-semibold text-blue-600">{total}</span>{" "}
              lowongan
            </>
          )}
        </p>
        {loading && <Loader2 className="w-4 h-4 text-blue-600 animate-spin" />}
      </div>

      {/* Job List */}
      <div className="space-y-4">
        {lowongan.map((job) => (
          <Link key={job.id} href={`/lowongan/${job.id}`}>
            <JobCard job={job} />
          </Link>
        ))}

        {!loading && lowongan.length === 0 && (
          <div className="py-20 text-center">
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-10 h-10 text-slate-400" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">
              Tidak Ada Lowongan
            </h3>
            <p className="text-sm text-slate-500">
              {hasActiveFilters
                ? "Coba gunakan filter yang berbeda"
                : "Belum ada lowongan tersedia"}
            </p>
          </div>
        )}
      </div>

      {/* Pagination */}
      {!loading && totalPages > 1 && (
        <div className="pt-4">
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    if (filters.page > 1) handlePageChange(filters.page - 1);
                  }}
                  className={
                    filters.page === 1 ? "opacity-50 pointer-events-none" : ""
                  }
                />
              </PaginationItem>

              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum = i + 1;
                if (totalPages > 5 && filters.page > 3) {
                  pageNum = filters.page - 2 + i;
                  if (pageNum > totalPages) return null;
                }
                return pageNum <= totalPages ? (
                  <PaginationItem key={pageNum}>
                    <PaginationLink
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        handlePageChange(pageNum);
                      }}
                      isActive={filters.page === pageNum}
                    >
                      {pageNum}
                    </PaginationLink>
                  </PaginationItem>
                ) : null;
              }).filter(Boolean)}

              <PaginationItem>
                <PaginationNext
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    if (filters.page < totalPages)
                      handlePageChange(filters.page + 1);
                  }}
                  className={
                    filters.page === totalPages
                      ? "opacity-50 pointer-events-none"
                      : ""
                  }
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      )}
    </div>
  );
}

function JobListSkeleton() {
  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="h-12 bg-white rounded-xl animate-pulse shadow-sm" />
      <div className="hidden md:flex gap-2">
        {[1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className="h-8 w-24 bg-slate-200 rounded-full animate-pulse"
          />
        ))}
      </div>
      <div className="h-4 w-48 bg-slate-200 rounded animate-pulse" />
      <div className="space-y-4">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={i}
            className="bg-white rounded-2xl p-6 animate-pulse shadow-sm"
          >
            <div className="flex gap-4">
              <div className="w-16 h-16 bg-slate-100 rounded-xl" />
              <div className="flex-1 space-y-3">
                <div className="flex gap-3">
                  <div className="h-5 w-20 bg-slate-100 rounded-full" />
                  <div className="h-5 w-24 bg-slate-100 rounded-full" />
                </div>
                <div className="h-6 w-3/4 bg-slate-100 rounded" />
                <div className="flex gap-4">
                  <div className="h-4 w-32 bg-slate-100 rounded" />
                  <div className="h-4 w-28 bg-slate-100 rounded" />
                  <div className="h-4 w-36 bg-slate-100 rounded" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
