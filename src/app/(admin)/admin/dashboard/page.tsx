"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Briefcase,
  Bookmark,
  CheckCircle,
  Clock,
  Eye,
  XCircle,
  Building2,
  ArrowRight,
  TrendingUp,
  Calendar,
  MapPin,
  DollarSign,
  Sparkles,
  Users,
  Award,
  Loader2,
} from "lucide-react";

interface DashboardStats {
  user: {
    nama: string;
    peran: string;
    jurusan: string;
    angkatan: number;
    status_saat_ini: string;
  };
  stats: {
    totalLamaran: number;
    diterima: number;
    diproses: number;
    ditinjau: number;
    ditolak: number;
    bookmarks: number;
    totalLowongan: number;
  };
}

interface RecentApplication {
  id: string;
  status: string;
  tanggal_lamar: string;
  lowongan: {
    id: string;
    judul: string;
    lokasi: string;
    tipe_pekerjaan: string;
    perusahaan: {
      id: string;
      nama: string;
      logo: string | null;
    };
  };
}

interface LowonganTerbaru {
  id: string;
  judul: string;
  lokasi: string;
  tipe_pekerjaan: string;
  gaji_minimal: number;
  gaji_maksimal: number;
  dibuat_pada: string;
  perusahaan: {
    id: string;
    nama: string;
    logo: string | null;
  };
}

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [recentApplications, setRecentApplications] = useState<RecentApplication[]>([]);
  const [lowonganTerbaru, setLowonganTerbaru] = useState<LowonganTerbaru[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setError(null);
      const [statsRes, applicationsRes, lowonganRes] = await Promise.all([
        fetch("/api/dashboard/stats"),
        fetch("/api/dashboard/application?limit=5"),
        fetch("/api/lowongan/terbaru?limit=4"), // Endpoint untuk lowongan terbaru
      ]);

      if (!statsRes.ok) throw new Error("Failed to fetch stats");
      if (!applicationsRes.ok) throw new Error("Failed to fetch applications");
      if (!lowonganRes.ok) throw new Error("Failed to fetch lowongan terbaru");

      const statsData = await statsRes.json();
      const applicationsData = await applicationsRes.json();
      const lowonganData = await lowonganRes.json();

      if (statsData.success) setStats(statsData.data);
      if (applicationsData.success) setRecentApplications(applicationsData.data);
      if (lowonganData.success) setLowonganTerbaru(lowonganData.data);
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
      setError("Gagal memuat data dashboard");
    } finally {
      setLoading(false);
    }
  };

  const getStatusVariant = (status: string): "default" | "secondary" | "destructive" | "outline" => {
    switch (status) {
      case "DITERIMA": return "default";
      case "DIPROSES": return "secondary";
      case "DITINJAU": return "outline";
      case "DITOLAK": return "destructive";
      default: return "secondary";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "DITERIMA": return <CheckCircle className="h-3 w-3 sm:h-4 sm:w-4 text-emerald-500" />;
      case "DIPROSES": return <Clock className="h-3 w-3 sm:h-4 sm:w-4 text-blue-500" />;
      case "DITINJAU": return <Eye className="h-3 w-3 sm:h-4 sm:w-4 text-amber-500" />;
      case "DITOLAK": return <XCircle className="h-3 w-3 sm:h-4 sm:w-4 text-rose-500" />;
      default: return <Briefcase className="h-3 w-3 sm:h-4 sm:w-4 text-gray-500" />;
    }
  };

  const formatRupiah = (amount: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (date: string) => {
    const now = new Date();
    const created = new Date(date);
    const diffDays = Math.floor((now.getTime() - created.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return "Hari ini";
    if (diffDays === 1) return "Kemarin";
    if (diffDays < 7) return `${diffDays} hari lalu`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} minggu lalu`;
    return created.toLocaleDateString("id-ID", { day: "numeric", month: "short" });
  };

  const successRate = stats?.stats.totalLamaran
    ? ((stats.stats.diterima / stats.stats.totalLamaran) * 100).toFixed(0)
    : 0;

  if (loading) {
    return <DashboardSkeleton />;
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <XCircle className="h-12 w-12 text-rose-500 mx-auto mb-4" />
          <p className="text-muted-foreground">{error}</p>
          <Button onClick={() => fetchDashboardData()} className="mt-4">
            Coba Lagi
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 sm:space-y-6 md:space-y-8">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent">
            Dashboard
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground mt-1">
            Selamat datang kembali, {stats?.user.nama}
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
          <Button  size="default" className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800">
            <Link href="/profile" className="flex items-center justify-center">
              <Users className="mr-2 h-4 w-4" />
              Profil Saya
            </Link>
          </Button>
        </div>
      </div>

      {/* User Info Card */}
      {stats && (
        <Card className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-0 shadow-lg">
          <CardContent className="p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center gap-3 sm:gap-4">
                <Avatar className="h-12 w-12 sm:h-16 sm:w-16 border-2 border-white/20">
                  <AvatarFallback className="bg-white/20 text-white text-base sm:text-xl">
                    {stats.user.nama?.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h2 className="text-base sm:text-lg md:text-xl font-semibold">
                    {stats.user.nama}
                  </h2>
                  <div className="flex flex-wrap gap-2 sm:gap-3 mt-1 sm:mt-2 text-xs sm:text-sm text-blue-100">
                    <span className="flex items-center gap-1">
                      <Briefcase className="h-3 w-3" />
                      {stats.user.jurusan}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      Angkatan {stats.user.angkatan}
                    </span>
                    <span className="flex items-center gap-1">
                      <Award className="h-3 w-3" />
                      {stats.user.status_saat_ini === "SEKOLAH"
                        ? "Siswa Aktif"
                        : stats.user.status_saat_ini === "BEKERJA"
                          ? "Bekerja"
                          : stats.user.status_saat_ini === "KULIAH"
                            ? "Kuliah"
                            : "Mencari Kerja"}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 bg-white/10 rounded-lg px-3 py-1.5 sm:px-4 sm:py-2 backdrop-blur self-start sm:self-auto">
                <TrendingUp className="h-4 w-4 sm:h-5 sm:w-5" />
                <span className="text-xs sm:text-sm font-medium">
                  Success Rate: {successRate}%
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
        <Card className="hover:shadow-lg transition-all duration-300">
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm font-medium text-muted-foreground">Total Lamaran</p>
                <p className="text-xl sm:text-2xl md:text-3xl font-bold mt-1 sm:mt-2">
                  {stats?.stats.totalLamaran || 0}
                </p>
              </div>
              <div className="h-10 w-10 sm:h-12 sm:w-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <Briefcase className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-all duration-300">
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm font-medium text-muted-foreground">Bookmark</p>
                <p className="text-xl sm:text-2xl md:text-3xl font-bold mt-1 sm:mt-2">
                  {stats?.stats.bookmarks || 0}
                </p>
              </div>
              <div className="h-10 w-10 sm:h-12 sm:w-12 bg-amber-100 rounded-xl flex items-center justify-center">
                <Bookmark className="h-5 w-5 sm:h-6 sm:w-6 text-amber-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-all duration-300">
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm font-medium text-muted-foreground">Diterima</p>
                <p className="text-xl sm:text-2xl md:text-3xl font-bold text-emerald-600 mt-1 sm:mt-2">
                  {stats?.stats.diterima || 0}
                </p>
              </div>
              <div className="h-10 w-10 sm:h-12 sm:w-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                <CheckCircle className="h-5 w-5 sm:h-6 sm:w-6 text-emerald-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-all duration-300">
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm font-medium text-muted-foreground">Lowongan Aktif</p>
                <p className="text-xl sm:text-2xl md:text-3xl font-bold mt-1 sm:mt-2">
                  {stats?.stats.totalLowongan || 0}
                </p>
              </div>
              <div className="h-10 w-10 sm:h-12 sm:w-12 bg-purple-100 rounded-xl flex items-center justify-center">
                <Building2 className="h-5 w-5 sm:h-6 sm:w-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Status Breakdown */}
      {stats && (
        <div className="grid grid-cols-2 gap-2 sm:gap-3">
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg sm:rounded-xl p-3 sm:p-4 border border-blue-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm text-blue-600 font-medium">Diproses</p>
                <p className="text-lg sm:text-xl md:text-2xl font-bold text-blue-700">
                  {stats.stats.diproses}
                </p>
              </div>
              <Clock className="h-5 w-5 sm:h-6 sm:w-6 text-blue-500" />
            </div>
          </div>
          <div className="bg-gradient-to-r from-amber-50 to-amber-100 rounded-lg sm:rounded-xl p-3 sm:p-4 border border-amber-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm text-amber-600 font-medium">Ditinjau</p>
                <p className="text-lg sm:text-xl md:text-2xl font-bold text-amber-700">
                  {stats.stats.ditinjau}
                </p>
              </div>
              <Eye className="h-5 w-5 sm:h-6 sm:w-6 text-amber-500" />
            </div>
          </div>
          <div className="bg-gradient-to-r from-emerald-50 to-emerald-100 rounded-lg sm:rounded-xl p-3 sm:p-4 border border-emerald-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm text-emerald-600 font-medium">Diterima</p>
                <p className="text-lg sm:text-xl md:text-2xl font-bold text-emerald-700">
                  {stats.stats.diterima}
                </p>
              </div>
              <CheckCircle className="h-5 w-5 sm:h-6 sm:w-6 text-emerald-500" />
            </div>
          </div>
          <div className="bg-gradient-to-r from-rose-50 to-rose-100 rounded-lg sm:rounded-xl p-3 sm:p-4 border border-rose-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm text-rose-600 font-medium">Ditolak</p>
                <p className="text-lg sm:text-xl md:text-2xl font-bold text-rose-700">
                  {stats.stats.ditolak}
                </p>
              </div>
              <XCircle className="h-5 w-5 sm:h-6 sm:w-6 text-rose-500" />
            </div>
          </div>
        </div>
      )}

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
        {/* Recent Applications */}
        <Card className="overflow-hidden">
          <CardHeader className="p-4 sm:p-6 bg-gradient-to-r from-slate-50 to-white border-b">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <CardTitle className="text-base sm:text-lg flex items-center gap-2">
                  <Briefcase className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600" />
                  Lamaran Terbaru
                </CardTitle>
                <CardDescription className="text-xs sm:text-sm">
                  5 lamaran terakhir yang Anda kirim
                </CardDescription>
              </div>
              <Button variant="ghost" size="sm"  className="text-blue-600 -mr-2">
                <Link href="/dashboard/applications" className="flex items-center gap-1">
                  Lihat semua <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4" />
                </Link>
              </Button>
            </div>
          </CardHeader>
          <div className="divide-y">
            {recentApplications.length > 0 ? (
              recentApplications.map((app, idx) => (
                <div key={app.id} className="px-4 py-3 sm:px-6 sm:py-4 hover:bg-slate-50 transition-colors cursor-pointer group">
                  <div className="flex items-center justify-between">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm sm:text-base font-semibold text-slate-900 group-hover:text-blue-600 transition-colors truncate">
                        {app.lowongan.judul}
                      </h3>
                      <p className="text-xs sm:text-sm text-muted-foreground mt-0.5 sm:mt-1 truncate">
                        {app.lowongan.perusahaan.nama}
                      </p>
                      <div className="flex flex-wrap items-center gap-2 sm:gap-3 mt-1 sm:mt-2">
                        <span className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Calendar className="h-3 w-3" />
                          {new Date(app.tanggal_lamar).toLocaleDateString("id-ID")}
                        </span>
                        <span className="flex items-center gap-1 text-xs text-muted-foreground">
                          <MapPin className="h-3 w-3" />
                          {app.lowongan.lokasi}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 sm:gap-2 ml-2">
                      <Badge variant={getStatusVariant(app.status)} className="text-xs whitespace-nowrap">
                        {app.status}
                      </Badge>
                      {getStatusIcon(app.status)}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="px-4 py-8 sm:px-6 sm:py-12 text-center">
                <Briefcase className="h-10 w-10 sm:h-12 sm:w-12 mx-auto text-muted-foreground/50 mb-3" />
                <p className="text-sm sm:text-base text-muted-foreground">Belum ada lamaran yang dikirim</p>
               
              </div>
            )}
          </div>
        </Card>

        {/* Lowongan Terbaru */}
        <Card className="overflow-hidden">
          <CardHeader className="p-4 sm:p-6 bg-gradient-to-r from-slate-50 to-white border-b">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <CardTitle className="text-base sm:text-lg flex items-center gap-2">
                  <Sparkles className="h-4 w-4 sm:h-5 sm:w-5 text-amber-500" />
                  Lowongan Terbaru
                </CardTitle>
                <CardDescription className="text-xs sm:text-sm">
                  Lowongan pekerjaan terbaru yang tersedia
                </CardDescription>
              </div>
              <Button variant="ghost" size="sm"  className="text-blue-600 -mr-2">
                <Link href="/admin/lowongan" className="flex items-center gap-1">
                  Lihat semua <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4" />
                </Link>
              </Button>
            </div>
          </CardHeader>
          <div className="divide-y">
            {lowonganTerbaru.length > 0 ? (
              lowonganTerbaru.map((job) => (
                <div key={job.id} className="px-4 py-3 sm:px-6 sm:py-4 hover:bg-slate-50 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-sm sm:text-base font-semibold text-slate-900 truncate">
                          {job.judul}
                        </h3>
                        <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                          {formatDate(job.dibuat_pada)}
                        </Badge>
                      </div>
                      <p className="text-xs sm:text-sm text-muted-foreground mt-0.5 sm:mt-1 truncate">
                        {job.perusahaan.nama}
                      </p>
                      <div className="flex flex-wrap gap-1 sm:gap-2 mt-2">
                        <Badge variant="secondary" className="gap-1 text-xs">
                          <Briefcase className="h-3 w-3" />
                          {job.tipe_pekerjaan}
                        </Badge>
                        <Badge variant="secondary" className="gap-1 text-xs">
                          <MapPin className="h-3 w-3" />
                          {job.lokasi}
                        </Badge>
                        <Badge variant="secondary" className="gap-1 text-xs">
                          <DollarSign className="h-3 w-3" />
                          {formatRupiah(job.gaji_minimal)} - {formatRupiah(job.gaji_maksimal)}
                        </Badge>
                      </div>
                    </div>
                    <Button  size="sm" className="w-full sm:w-auto">
                      <Link href={`/lowongan/${job.id}`}>Lamar</Link>
                    </Button>
                  </div>
                </div>
              ))
            ) : (
              <div className="px-4 py-8 sm:px-6 sm:py-12 text-center">
                <Building2 className="h-10 w-10 sm:h-12 sm:w-12 mx-auto text-muted-foreground/50 mb-3" />
                <p className="text-sm sm:text-base text-muted-foreground">Belum ada lowongan terbaru</p>
                <Button  variant="link" size="sm" className="mt-2">
                  <Link href="/lowongan">Lihat Lowongan →</Link>
                </Button>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}

// Skeleton Loading Component
function DashboardSkeleton() {
  return (
    <div className="space-y-4 sm:space-y-6 md:space-y-8">
      {/* Header Skeleton */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
        <div className="space-y-2">
          <Skeleton className="h-8 w-32 sm:h-9 sm:w-40" />
          <Skeleton className="h-4 w-48 sm:h-5 sm:w-64" />
        </div>
        <Skeleton className="h-9 w-full sm:w-32" />
      </div>

      {/* User Info Card Skeleton */}
      <Card className="bg-gradient-to-r from-blue-600 to-indigo-600 border-0">
        <CardContent className="p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-3 sm:gap-4">
              <Skeleton className="h-12 w-12 sm:h-16 sm:w-16 rounded-full bg-white/20" />
              <div className="space-y-2">
                <Skeleton className="h-5 w-32 sm:h-6 sm:w-40 bg-white/20" />
                <div className="flex gap-2">
                  <Skeleton className="h-3 w-16 bg-white/20" />
                  <Skeleton className="h-3 w-20 bg-white/20" />
                  <Skeleton className="h-3 w-24 bg-white/20" />
                </div>
              </div>
            </div>
            <Skeleton className="h-8 w-28 bg-white/20 rounded-lg" />
          </div>
        </CardContent>
      </Card>

      {/* Stats Cards Skeleton */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
        {[...Array(4)].map((_, i) => (
          <Card key={i}>
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <Skeleton className="h-3 w-16 sm:h-4 sm:w-20" />
                  <Skeleton className="h-6 w-12 sm:h-8 sm:w-16" />
                </div>
                <Skeleton className="h-10 w-10 sm:h-12 sm:w-12 rounded-xl" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Status Breakdown Skeleton */}
      <div className="grid grid-cols-2 gap-2 sm:gap-3">
        {[...Array(4)].map((_, i) => (
          <Skeleton key={i} className="h-20 sm:h-24 rounded-lg" />
        ))}
      </div>

      {/* Two Column Layout Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
        {[...Array(2)].map((_, i) => (
          <Card key={i} className="overflow-hidden">
            <CardHeader className="p-4 sm:p-6 border-b">
              <div className="flex justify-between items-center">
                <div className="space-y-1">
                  <Skeleton className="h-5 w-32" />
                  <Skeleton className="h-3 w-48" />
                </div>
                <Skeleton className="h-8 w-24" />
              </div>
            </CardHeader>
            <div className="divide-y">
              {[...Array(3)].map((_, j) => (
                <div key={j} className="p-4 sm:p-6">
                  <div className="flex justify-between">
                    <div className="space-y-2 flex-1">
                      <Skeleton className="h-4 w-40" />
                      <Skeleton className="h-3 w-32" />
                      <div className="flex gap-2">
                        <Skeleton className="h-3 w-20" />
                        <Skeleton className="h-3 w-24" />
                      </div>
                    </div>
                    <Skeleton className="h-8 w-20" />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}