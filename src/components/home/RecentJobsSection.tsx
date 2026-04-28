// components/home/RecentJobsSection.tsx
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Building2, MapPin, Clock, Users, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";

// Helper functions
function formatSalary(min?: number, max?: number) {
  if (!min && !max) return null;
  if (min && max) return `Rp ${min.toLocaleString()} - ${max.toLocaleString()}`;
  if (min) return `Rp ${min.toLocaleString()}+`;
  if (max) return `Up to Rp ${max.toLocaleString()}`;
  return null;
}

function formatDate(dateString: string) {
  const date = new Date(dateString);
  const now = new Date();
  const diffTime = Math.abs(now.getTime() - date.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return "Hari ini";
  if (diffDays === 1) return "Kemarin";
  if (diffDays < 7) return `${diffDays} hari yang lalu`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} minggu yang lalu`;
  return `${Math.floor(diffDays / 30)} bulan yang lalu`;
}

function getJobTypeColor(type: string) {
  const colors: Record<string, string> = {
    FULLTIME: "bg-green-100 text-green-700 border-green-200",
    PARTTIME: "bg-blue-100 text-blue-700 border-blue-200",
    MAGANG: "bg-purple-100 text-purple-700 border-purple-200",
    FREELANCE: "bg-orange-100 text-orange-700 border-orange-200",
    KONTRAK: "bg-yellow-100 text-yellow-700 border-yellow-200",
  };
  return colors[type] || "bg-gray-100 text-gray-700 border-gray-200";
}

function getJobTypeLabel(type: string) {
  const labels: Record<string, string> = {
    FULLTIME: "Full Time",
    PARTTIME: "Part Time",
    MAGANG: "Magang",
    FREELANCE: "Freelance",
    KONTRAK: "Kontrak",
  };
  return labels[type] || type;
}

// Loading Skeleton
function RecentJobsSkeleton() {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-slate-50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
          <div className="space-y-4">
            <div className="h-6 w-32 bg-slate-200 rounded-full animate-pulse" />
            <div className="h-10 w-64 bg-slate-200 rounded-lg animate-pulse" />
            <div className="h-6 w-48 bg-slate-200 rounded animate-pulse" />
          </div>
          <div className="h-10 w-40 bg-slate-200 rounded-lg animate-pulse" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="rounded-2xl border border-slate-100 overflow-hidden">
              <CardHeader className="pb-4">
                <div className="flex justify-between items-start">
                  <div className="w-14 h-14 bg-slate-200 rounded-xl animate-pulse" />
                  <div className="h-6 w-20 bg-slate-200 rounded-full animate-pulse" />
                </div>
                <div className="h-6 bg-slate-200 rounded w-3/4 mt-4 animate-pulse" />
                <div className="h-4 bg-slate-200 rounded w-1/2 animate-pulse" />
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="h-4 bg-slate-200 rounded w-1/2 animate-pulse" />
                <div className="h-4 bg-slate-200 rounded w-2/3 animate-pulse" />
                <div className="h-4 bg-slate-200 rounded w-1/3 animate-pulse" />
              </CardContent>
              <CardFooter>
                <div className="h-10 w-full bg-slate-200 rounded-xl animate-pulse" />
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

// Main Component
export function RecentJobsSection() {
  const [recentJobs, setRecentJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);
        const response = await fetch('/api/lowongan?limit=3&is_active=true');
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const json = await response.json();
        
        if (json.success) {
          setRecentJobs(json.data);
        } else {
          throw new Error(json.message || 'Failed to fetch jobs');
        }
      } catch (err) {
        console.error('Error fetching jobs:', err);
        setError(err instanceof Error ? err.message : 'Failed to load jobs');
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  if (loading) {
    return <RecentJobsSkeleton />;
  }

  if (error) {
    return (
      <section className="py-24 bg-gradient-to-b from-white to-slate-50">
        <div className="container mx-auto px-6 text-center">
          <div className="text-red-500 mb-4">⚠️</div>
          <h3 className="text-lg font-semibold text-slate-800 mb-2">Gagal Memuat Lowongan</h3>
          <p className="text-slate-500 mb-4">{error}</p>
          <Button onClick={() => window.location.reload()} variant="outline">
            Coba Lagi
          </Button>
        </div>
      </section>
    );
  }

  if (recentJobs.length === 0) {
    return (
      <section className="py-24 bg-gradient-to-b from-white to-slate-50">
        <div className="container mx-auto px-6 text-center">
          <div className="text-slate-400 mb-4 text-4xl">📭</div>
          <h3 className="text-lg font-semibold text-slate-800 mb-2">Belum Ada Lowongan</h3>
          <p className="text-slate-500">Saat ini belum ada lowongan tersedia. Silakan cek kembali nanti.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-24 bg-gradient-to-b from-white to-slate-50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
          <div className="space-y-4">
            <Badge variant="secondary" className="w-fit px-4 py-1.5 text-[10px] font-black uppercase tracking-widest">
              Peluang Terbaru
            </Badge>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-slate-900 to-slate-600">
              Lowongan Terkini
            </h2>
            <p className="text-slate-500 text-lg">Temukan peluang karir terbaik untuk masa depanmu</p>
          </div>
          <Link href="/lowongan">
            <Button variant="ghost" className="font-bold text-primary gap-2 hover:gap-3 transition-all duration-300 group">
              Lihat Semua Lowongan
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentJobs.map((job: any) => (
            <Card key={job.id} className="group rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden h-full bg-white hover:-translate-y-1">
              <CardHeader className="pb-4">
                <div className="flex justify-between items-start">
                  <div className="w-14 h-14 bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl flex items-center justify-center font-black text-primary text-xl group-hover:scale-110 transition-transform">
                    {job.perusahaan?.nama?.substring(0, 2).toUpperCase() || "??"}
                  </div>
                  <Badge className={`${getJobTypeColor(job.tipe_pekerjaan)} border`}>
                    {getJobTypeLabel(job.tipe_pekerjaan)}
                  </Badge>
                </div>
                <CardTitle className="text-xl font-bold mt-4 group-hover:text-primary transition-colors line-clamp-2">
                  {job.judul}
                </CardTitle>
                <CardDescription className="flex items-center gap-2 text-sm font-medium">
                  <Building2 className="w-4 h-4" />
                  {job.perusahaan?.nama || "Perusahaan Mitra"}
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-3 pb-6">
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <MapPin className="w-4 h-4 text-slate-400" />
                  <span>{job.lokasi || "Lokasi tersedia"}</span>
                </div>

                {formatSalary(job.gaji_minimal, job.gaji_maksimal) && (
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <DollarSign className="w-4 h-4 text-slate-400" />
                    <span className="font-medium text-green-600">{formatSalary(job.gaji_minimal, job.gaji_maksimal)}</span>
                  </div>
                )}

                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <Clock className="w-4 h-4" />
                  <span>Diposting {formatDate(job.dibuat_pada)}</span>
                </div>

                {job.jumlah_pelamar !== undefined && (
                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    <Users className="w-4 h-4" />
                    <span>{job.jumlah_pelamar} pelamar</span>
                  </div>
                )}
              </CardContent>

              <CardFooter className="pt-0">
                <Link href={`/lowongan/${job.id}`} className="w-full">
                  <Button variant="default" className="w-full rounded-xl font-semibold">
                    Lihat Detail
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}