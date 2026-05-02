// app/dashboard/page.tsx
"use client";

import { JSX, useState } from "react";
import Link from "next/link";
import {
  Briefcase,
  Building2,
  Bookmark,
  FileText,
  TrendingUp,
  Clock,
  Eye,
  ArrowRight,
  CheckCircle,
  XCircle,
  Clock8,
  Calendar,
  DollarSign,
  MapPin,
  Sparkles,
  Award,
  UserCheck,
  Activity,
  PieChart,
  ChevronRight,
  Zap,
  Shield,
  Star,
  Search,
  Filter,
} from "lucide-react";
import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";

// Data Dummy
const DUMMY_USER = {
  id: "1",
  nama: "Ahmad Fauzi",
  email: "ahmad.fauzi@example.com",
  peran: "alumni",
  avatar: null,
};

const DUMMY_RECENT_APPLICATIONS = [
  {
    id: "1",
    lowongan_id: "101",
    status: "DIPROSES",
    tanggal_lamar: "2024-01-15T00:00:00Z",
    lowongan: {
      id: "101",
      judul: "Frontend Developer",
      perusahaan: "PT. Teknologi Nusantara",
      lokasi: "Jakarta Selatan",
      tipe_pekerjaan: "FULLTIME",
      gaji_minimal: 5000000,
      gaji_maksimal: 8000000,
    },
  },
  {
    id: "2",
    lowongan_id: "102",
    status: "INTERVIEW",
    tanggal_lamar: "2024-01-10T00:00:00Z",
    lowongan: {
      id: "102",
      judul: "UI/UX Designer",
      perusahaan: "PT. Kreatif Digital",
      lokasi: "Bandung",
      tipe_pekerjaan: "FULLTIME",
      gaji_minimal: 6000000,
      gaji_maksimal: 9000000,
    },
  },
  {
    id: "3",
    lowongan_id: "103",
    status: "DITERIMA",
    tanggal_lamar: "2024-01-05T00:00:00Z",
    lowongan: {
      id: "103",
      judul: "Backend Developer",
      perusahaan: "PT. Solusi Teknologi",
      lokasi: "Surabaya",
      tipe_pekerjaan: "FULLTIME",
      gaji_minimal: 7000000,
      gaji_maksimal: 10000000,
    },
  },
  {
    id: "4",
    lowongan_id: "104",
    status: "DITOLAK",
    tanggal_lamar: "2023-12-20T00:00:00Z",
    lowongan: {
      id: "104",
      judul: "Digital Marketing",
      perusahaan: "PT. Media Cepat",
      lokasi: "Jakarta Pusat",
      tipe_pekerjaan: "FULLTIME",
      gaji_minimal: 4500000,
      gaji_maksimal: 6000000,
    },
  },
];

const DUMMY_RECOMMENDATIONS = [
  {
    id: "201",
    judul: "Software Engineer",
    perusahaan: "PT. Google Indonesia",
    lokasi: "Jakarta",
    tipe_pekerjaan: "FULLTIME",
    gaji_minimal: 15000000,
    gaji_maksimal: 25000000,
    deskripsi_singkat: "Kami mencari software engineer yang berpengalaman dalam pengembangan web.",
  },
  {
    id: "202",
    judul: "Data Analyst",
    perusahaan: "PT. Shopee Indonesia",
    lokasi: "Jakarta",
    tipe_pekerjaan: "FULLTIME",
    gaji_minimal: 8000000,
    gaji_maksimal: 12000000,
    deskripsi_singkat: "Menganalisis data untuk mendukung keputusan bisnis.",
  },
  {
    id: "203",
    judul: "Mobile Developer",
    perusahaan: "PT. Tokopedia",
    lokasi: "Jakarta",
    tipe_pekerjaan: "FULLTIME",
    gaji_minimal: 10000000,
    gaji_maksimal: 15000000,
    deskripsi_singkat: "Mengembangkan aplikasi mobile untuk platform iOS dan Android.",
  },
  {
    id: "204",
    judul: "IT Support",
    perusahaan: "PT. Astra International",
    lokasi: "Jakarta",
    tipe_pekerjaan: "FULLTIME",
    gaji_minimal: 5000000,
    gaji_maksimal: 7000000,
    deskripsi_singkat: "Memberikan dukungan teknis untuk karyawan.",
  },
];

const DUMMY_BOOKMARKS = [
  {
    id: "301",
    lowongan_id: "201",
    lowongan: DUMMY_RECOMMENDATIONS[0],
  },
  {
    id: "302",
    lowongan_id: "202",
    lowongan: DUMMY_RECOMMENDATIONS[1],
  },
];

const STATUS_CONFIG: Record<string, { label: string; color: string; icon: JSX.Element }> = {
  DIPROSES: {
    label: "Diproses",
    color: "bg-amber-100 text-amber-700 border-amber-200",
    icon: <Clock8 className="w-3 h-3" />,
  },
  DITERIMA: {
    label: "Diterima",
    color: "bg-emerald-100 text-emerald-700 border-emerald-200",
    icon: <CheckCircle className="w-3 h-3" />,
  },
  DITOLAK: {
    label: "Ditolak",
    color: "bg-red-100 text-red-700 border-red-200",
    icon: <XCircle className="w-3 h-3" />,
  },
  INTERVIEW: {
    label: "Interview",
    color: "bg-blue-100 text-blue-700 border-blue-200",
    icon: <Calendar className="w-3 h-3" />,
  },
};

// Helper Functions
const formatRupiah = (amount: number | null): string => {
  if (!amount) return "Rp Negotiable";
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(amount);
};

const formatRelativeTime = (date: string): string => {
  const now = new Date();
  const diff = now.getTime() - new Date(date).getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  if (days === 0) return "Hari ini";
  if (days === 1) return "Kemarin";
  if (days < 7) return `${days} hari lalu`;
  if (days < 30) return `${Math.floor(days / 7)} minggu lalu`;
  return `${Math.floor(days / 30)} bulan lalu`;
};

const getCompanyInitials = (name: string): string => {
  return name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
};

// Components
function StatusBadge({ status }: { status: string }) {
  const config = STATUS_CONFIG[status] || {
    label: status,
    color: "bg-slate-100 text-slate-700 border-slate-200",
    icon: <Clock8 className="w-3 h-3" />,
  };

  return (
    <Badge variant="outline" className={`${config.color} gap-1.5 px-2.5 py-1 text-xs font-medium border`}>
      {config.icon}
      <span>{config.label}</span>
    </Badge>
  );
}

function StatCard({ title, value, icon: Icon, trend }: { title: string; value: number; icon: any; trend?: number }) {
  return (
    <motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.2 }}>
      <Card className="border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200">
        <CardContent className="p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">{title}</p>
              <p className="text-3xl font-bold text-slate-900 mt-1">{value.toLocaleString()}</p>
              {trend !== undefined && (
                <div className="flex items-center gap-1 mt-2">
                  <TrendingUp className={`w-3 h-3 ${trend >= 0 ? "text-emerald-500" : "text-red-500"}`} />
                  <span className={`text-xs font-medium ${trend >= 0 ? "text-emerald-600" : "text-red-600"}`}>
                    {trend >= 0 ? `+${trend}%` : `${trend}%`} dari bulan lalu
                  </span>
                </div>
              )}
            </div>
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center">
              <Icon className="w-5 h-5 text-blue-600" />
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export default function DashboardPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("all");

  const stats = {
    totalLamaran: DUMMY_RECENT_APPLICATIONS.length,
    diterima: DUMMY_RECENT_APPLICATIONS.filter((l) => l.status === "DITERIMA").length,
    diproses: DUMMY_RECENT_APPLICATIONS.filter((l) => l.status === "DIPROSES").length,
    bookmarks: DUMMY_BOOKMARKS.length,
  };

  const progressPercentage = stats.totalLamaran === 0 ? 0 : (stats.diproses / stats.totalLamaran) * 100;
  const acceptanceRate = stats.totalLamaran === 0 ? 0 : Math.round((stats.diterima / stats.totalLamaran) * 100);

  const filteredRecommendations = DUMMY_RECOMMENDATIONS.filter((job) =>
    job.judul.toLowerCase().includes(searchTerm.toLowerCase()) ||
    job.perusahaan.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Selamat Pagi";
    if (hour < 15) return "Selamat Siang";
    if (hour < 18) return "Selamat Sore";
    return "Selamat Malam";
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 font-sans p-6">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 md:p-8 mb-6"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-yellow-300" />
              <span className="text-xs font-mono text-blue-200 uppercase tracking-wider">Dashboard</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-white mb-1">
              {greeting()}, {DUMMY_USER.nama}!
            </h1>
            <p className="text-blue-100 text-sm max-w-md">
              Pantau perkembangan lamaran dan temukan peluang karir terbaik untuk masa depanmu.
            </p>
          </div>
          <Link href="/lowongan">
            <Button className="bg-white text-blue-600 hover:bg-slate-100 shadow-lg gap-2 rounded-xl font-medium">
              <Zap className="w-4 h-4" />
              Cari Lowongan
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Total Lamaran" value={stats.totalLamaran} icon={FileText} trend={12} />
        <StatCard title="Diproses" value={stats.diproses} icon={Clock} />
        <StatCard title="Diterima" value={stats.diterima} icon={CheckCircle} />
        <StatCard title="Lowongan Tersimpan" value={stats.bookmarks} icon={Bookmark} />
      </div>

      {/* Main Content */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Recent Applications */}
          <Card className="border border-slate-200 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <div>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Activity className="w-5 h-5 text-blue-600" />
                  Lamaran Terbaru
                </CardTitle>
                <CardDescription>Status lamaran yang baru saja Anda kirim</CardDescription>
              </div>
              <Link href="/applications">
                <Button variant="ghost" size="sm" className="gap-1 text-slate-500">
                  Lihat semua
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </Link>
            </CardHeader>
            <CardContent>
              {DUMMY_RECENT_APPLICATIONS.length === 0 ? (
                <div className="text-center py-10">
                  <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Briefcase className="w-8 h-8 text-slate-400" />
                  </div>
                  <p className="text-slate-500 font-medium">Belum ada lamaran</p>
                  <p className="text-slate-400 text-sm mt-1">Mulai melamar pekerjaan sekarang</p>
                  <Link href="/lowongan">
                    <Button variant="link" className="mt-3">
                      Jelajahi Lowongan
                    </Button>
                  </Link>
                </div>
              ) : (
                <div className="space-y-3">
                  {DUMMY_RECENT_APPLICATIONS.map((lamar, index) => (
                    <motion.div
                      key={lamar.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="group flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-all duration-200"
                    >
                      <div className="flex gap-3 mb-3 sm:mb-0">
                        <Avatar className="h-11 w-11 border shadow-sm">
                          <AvatarFallback className="bg-gradient-to-br from-blue-500 to-indigo-500 text-white text-sm font-semibold">
                            {getCompanyInitials(lamar.lowongan.perusahaan)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h4 className="font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">
                            {lamar.lowongan.judul}
                          </h4>
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1">
                            <span className="text-sm text-slate-500">{lamar.lowongan.perusahaan}</span>
                            <span className="text-xs text-slate-300">•</span>
                            <div className="flex items-center gap-1">
                              <MapPin className="w-3 h-3 text-slate-400" />
                              <span className="text-xs text-slate-500">{lamar.lowongan.lokasi}</span>
                            </div>
                            <span className="text-xs text-slate-400">{formatRelativeTime(lamar.tanggal_lamar)}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <StatusBadge status={lamar.status} />
                        <Link href={`/lowongan/${lamar.lowongan_id}`}>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-blue-600">
                            <Eye className="w-4 h-4" />
                          </Button>
                        </Link>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Progress Card */}
          {stats.totalLamaran > 0 && (
            <Card className="border border-slate-200 shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <PieChart className="w-5 h-5 text-blue-600" />
                  Progres Lamaran
                </CardTitle>
                <CardDescription>Ringkasan status lamaran Anda</CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600">Tingkat Penerimaan</span>
                    <span className="font-semibold text-slate-900">{acceptanceRate}%</span>
                  </div>
                  <Progress value={acceptanceRate} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600">Lamaran Diproses</span>
                    <span className="font-semibold text-slate-900">
                      {stats.diproses} dari {stats.totalLamaran}
                    </span>
                  </div>
                  <Progress value={progressPercentage} className="h-2 bg-amber-100" />
                </div>
                <Separator />
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <p className="text-2xl font-bold text-emerald-600">{stats.diterima}</p>
                    <p className="text-xs text-slate-500">Diterima</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-amber-600">{stats.diproses}</p>
                    <p className="text-xs text-slate-500">Diproses</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Search & Filter */}
          <Card className="border border-slate-200 shadow-sm">
            <CardContent className="p-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <Input
                  placeholder="Cari rekomendasi lowongan..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </div>
            </CardContent>
          </Card>

          {/* Recommendations */}
          <Card className="border border-slate-200 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Star className="w-5 h-5 text-amber-500" />
                Rekomendasi untukmu
              </CardTitle>
              <CardDescription>Lowongan yang sesuai dengan profilmu</CardDescription>
            </CardHeader>
            <CardContent>
              {filteredRecommendations.length === 0 ? (
                <div className="text-center py-8">
                  <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                    <TrendingUp className="w-6 h-6 text-slate-400" />
                  </div>
                  <p className="text-slate-500 text-sm">Tidak ada rekomendasi</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredRecommendations.slice(0, 3).map((job, index) => (
                    <motion.div
                      key={job.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Link href={`/lowongan/${job.id}`} className="block group">
                        <div className="flex gap-3 p-3 rounded-xl hover:bg-slate-50 transition-all duration-200">
                          <Avatar className="h-10 w-10 border">
                            <AvatarFallback className="bg-blue-100 text-blue-700 text-xs font-semibold">
                              {getCompanyInitials(job.perusahaan)}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium text-sm text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-1">
                              {job.judul}
                            </h4>
                            <p className="text-xs text-slate-500 line-clamp-1">{job.perusahaan}</p>
                            <div className="flex flex-wrap items-center gap-2 mt-1">
                              <div className="flex items-center gap-0.5">
                                <MapPin className="w-3 h-3 text-slate-400" />
                                <span className="text-xs text-slate-500">{job.lokasi}</span>
                              </div>
                              {job.gaji_minimal && (
                                <>
                                  <span className="text-xs text-slate-300">•</span>
                                  <span className="text-xs font-medium text-emerald-600">
                                    {formatRupiah(job.gaji_minimal)}
                                  </span>
                                </>
                              )}
                            </div>
                          </div>
                          <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors" />
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              )}
            </CardContent>
            <CardFooter className="pt-0">
              <Link href="/lowongan" className="w-full">
                <Button variant="outline" size="sm" className="w-full gap-2">
                  Lihat Semua Lowongan
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </CardFooter>
          </Card>

          {/* Tips Card */}
          <Card className="border border-slate-200 shadow-sm bg-gradient-to-br from-slate-50 to-white">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Shield className="w-5 h-5 text-blue-600" />
                Tips Sukses
              </CardTitle>
              <CardDescription>Strategi meningkatkan peluang karir</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3 text-sm">
                <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                </div>
                <p className="text-slate-600">Lengkapi profil dengan CV dan portofolio terbaru</p>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Briefcase className="w-3.5 h-3.5 text-blue-600" />
                </div>
                <p className="text-slate-600">Sesuaikan surat lamaran dengan setiap posisi yang dilamar</p>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <div className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Clock className="w-3.5 h-3.5 text-amber-600" />
                </div>
                <p className="text-slate-600">Jangan lewatkan deadline, segera lamar jika tertarik</p>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 gap-3">
            <Link href="/bookmarks">
              <Button variant="outline" className="w-full gap-2 rounded-xl h-11">
                <Bookmark className="w-4 h-4" />
                Tersimpan
              </Button>
            </Link>
            <Link href="/profile">
              <Button variant="outline" className="w-full gap-2 rounded-xl h-11">
                <UserCheck className="w-4 h-4" />
                Edit Profil
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}