// src/app/page.tsx
"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Briefcase,
  Users,
  Building2,
  ChevronRight,
  GraduationCap,
  ArrowRight,
  Sparkles,
  Star,
  FileText,
  UserCheck,
  Search,
  MapPin,
  Clock,
  Award,
  DollarSign,
} from "lucide-react";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";
import Navbar from "@/components/Navbar";
import Swal from "sweetalert2";

// Types
interface Perusahaan {
  id: number;
  nama: string;
  logo?: string;
}

interface Lowongan {
  id: number;
  judul: string;
  tipe_pekerjaan: string;
  lokasi: string;
  gaji_minimal?: number;
  gaji_maksimal?: number;
  dibuat_pada: string;
  perusahaan?: Perusahaan;
  jumlah_pelamar?: number;
}

interface ApiResponse {
  success: boolean;
  data: Lowongan[];
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  message?: string;
}

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const statsData = [
  {
    label: "Mitra Aktif",
    value: "500+",
    icon: Building2,
    color: "text-blue-600",
  },
  {
    label: "Siswa Terserap",
    value: "12K+",
    icon: Users,
    color: "text-green-600",
  },
  { label: "Kepuasan", value: "98%", icon: Award, color: "text-purple-600" },
];

const partners = [
  "PT. Astra International",
  "PT. United Tractors",
  "PT. Telkom Indonesia",
  "PT. PLN (Persero)",
  "PT. Pertamina",
];

const steps = [
  {
    step: "01",
    title: "Registrasi",
    desc: "Buat akun alumni dengan data diri dan riwayat sekolah yang valid.",
    icon: Users,
  },
  {
    step: "02",
    title: "Lengkapi Profil",
    desc: "Unggah CV, portofolio, dan sertifikat kompetensi terbaikmu.",
    icon: FileText,
  },
  {
    step: "03",
    title: "Cari Lowongan",
    desc: "Temukan pekerjaan yang sesuai dengan bidang keahlianmu.",
    icon: Search,
  },
  {
    step: "04",
    title: "Apply & Kerja",
    desc: "Kirim lamaran dan pantau statusmu hingga penempatan kerja.",
    icon: UserCheck,
  },
];

const testimonials = [
  {
    id: 1,
    name: "Bpk. Heru Prasetyo",
    role: "HR Manager",
    company: "PT. Manufaktur Indonesia",
    quote:
      "BKK SMK memberikan kemudahan yang luar biasa dalam mencari kandidat lulusan terbaik. Sistemnya yang terintegrasi membantu kami melakukan screening dengan lebih cepat dan akurat.",
    rating: 5,
    image: "HP",
    type: "company",
  },
  {
    id: 2,
    name: "Siti Nurhaliza",
    role: "Junior Web Developer",
    company: "PT. Tech Indonesia",
    quote:
      "Berkat bimbingan karir dan informasi lowongan di BKK SMK, saya berhasil mendapatkan pekerjaan di bidang impian saya hanya satu bulan setelah lulus sekolah.",
    rating: 5,
    image: "SN",
    type: "alumni",
  },
];

export default function Home() {
  const [recentJobs, setRecentJobs] = useState<Lowongan[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { user, isLoading: authLoading } = useAuth();
  const router = useRouter();

  // Fetch recent jobs with error handling
  const fetchRecentJobs = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await fetch("/api/lowongan?limit=3&is_active=true");

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}: ${res.statusText}`);
      }

      const json: ApiResponse = await res.json();

      if (json.success && json.data) {
        setRecentJobs(json.data);
      } else {
        throw new Error(json.message || "Gagal mengambil data lowongan");
      }
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Failed to fetch jobs";
      setError(errorMessage);
      console.error("Failed to fetch jobs:", error);
      toast.error("Gagal memuat data lowongan", {
        description: "Silakan refresh halaman atau coba lagi nanti.",
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRecentJobs();
  }, [fetchRecentJobs]);

  // Handle navigation with loading state
  const handleNavigation = useCallback(
    (href: string) => {
      router.push(href);
    },
    [router]
  );

  // Format salary
  const formatSalary = useCallback((min?: number, max?: number) => {
    if (!min && !max) return null;
    if (min && max)
      return `Rp ${min.toLocaleString()} - ${max.toLocaleString()}`;
    if (min) return `Rp ${min.toLocaleString()}+`;
    if (max) return `Up to Rp ${max.toLocaleString()}`;
    return null;
  }, []);

  // Format date
  const formatDate = useCallback((dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return "Hari ini";
    if (diffDays === 1) return "Kemarin";
    if (diffDays < 7) return `${diffDays} hari yang lalu`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} minggu yang lalu`;
    return `${Math.floor(diffDays / 30)} bulan yang lalu`;
  }, []);

  // Get job type badge color
  const getJobTypeColor = useCallback((type: string) => {
    const colors = {
      FULLTIME: "bg-green-100 text-green-700 border-green-200",
      PARTTIME: "bg-blue-100 text-blue-700 border-blue-200",
      MAGANG: "bg-purple-100 text-purple-700 border-purple-200",
      FREELANCE: "bg-orange-100 text-orange-700 border-orange-200",
      KONTRAK: "bg-yellow-100 text-yellow-700 border-yellow-200",
    };
    return (
      colors[type as keyof typeof colors] ||
      "bg-gray-100 text-gray-700 border-gray-200"
    );
  }, []);

  const getJobTypeLabel = useCallback((type: string) => {
    const labels = {
      FULLTIME: "Full Time",
      PARTTIME: "Part Time",
      MAGANG: "Magang",
      FREELANCE: "Freelance",
      KONTRAK: "Kontrak",
    };
    return labels[type as keyof typeof labels] || type;
  }, []);

  // Handle CTA button click
  const handleCtaClick = useCallback(async (href: string) => {
    if (!user && (href === "/dashboard" || href === "/dashboard/post-job")) {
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
        router.push("/login");
      }
      return;
    }
    router.push(href);
  }, [user, router]);

  // Memoized components
  const heroButtons = useMemo(
    () => (
      <div className="flex flex-col sm:flex-row gap-4">
        {!user ? (
          <>
            <Button
              asChild
              size="lg"
              className="h-14 px-8 rounded-2xl font-bold shadow-2xl shadow-primary/30 transition-all hover:scale-105 bg-primary hover:bg-primary/90 group"
            >
              <Link href="/login" className="gap-2">
                Masuk
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-14 px-8 rounded-2xl font-bold bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-white/20 hover:scale-105 transition-all"
            >
              <Link href="/register">Daftar Sekarang</Link>
            </Button>
          </>
        ) : (
          <>
            <Button
              asChild
              size="lg"
              className="h-14 px-8 rounded-2xl font-bold shadow-2xl shadow-primary/30 transition-all hover:scale-105 bg-primary hover:bg-primary/90 group"
            >
              <Link href="/dashboard" className="gap-2">
                Dashboard
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-14 px-8 rounded-2xl font-bold bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-white/20 hover:scale-105 transition-all"
            >
              <Link href="/lowongan">Lihat Lowongan</Link>
            </Button>
          </>
        )}
      </div>
    ),
    [user]
  );

  // Loading skeleton component
  const JobSkeleton = () => (
    <Card className="rounded-2xl border border-slate-100 shadow-sm overflow-hidden h-full bg-white">
      <CardHeader className="pb-4">
        <div className="flex justify-between items-start">
          <Skeleton className="w-12 h-12 rounded-xl" />
          <Skeleton className="h-6 w-20 rounded-full" />
        </div>
        <Skeleton className="h-6 w-3/4 mt-4" />
        <Skeleton className="h-4 w-2/3 mt-2" />
      </CardHeader>
      <CardContent className="space-y-2">
        <Skeleton className="h-4 w-40" />
        <Skeleton className="h-4 w-32" />
      </CardContent>
      <CardFooter className="pt-0">
        <Skeleton className="h-10 w-full rounded-xl" />
      </CardFooter>
    </Card>
  );

  // Show loading state while checking auth
  if (authLoading) {
    return (
      <div className="min-h-screen bg-linear-to-b from-slate-50 via-white to-slate-50">
        <Navbar />
        <div className="flex items-center justify-center h-screen">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-slate-500">Memuat...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-b from-slate-50 via-white to-slate-50 font-sans">
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative min-h-150 lg:min-h-175 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-linear-to-r from-slate-900 via-slate-900/80 to-slate-900/40 z-10" />
            <div className="absolute inset-0 bg-linear-to-t from-black/50 to-transparent z-10" />
            <div className="absolute inset-0 bg-grid-white/[0.02] bg-size-[60px_60px] z-10" />
            <div className="absolute top-0 right-0 w-125 h-125 bg-primary/30 rounded-full blur-[100px] opacity-30" />
            <div className="absolute bottom-0 left-0 w-125 h-125 bg-blue-500/20 rounded-full blur-[100px] opacity-30" />
          </div>

          <div className="container mx-auto px-6 py-24 lg:py-32 relative z-20">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="max-w-4xl"
            >
              <Badge
                variant="outline"
                className="mb-6 py-2 px-5 border-primary/30 text-primary bg-primary/10 backdrop-blur-sm font-black uppercase tracking-widest text-[11px] rounded-full hover:bg-primary/20 transition-all"
              >
                <Sparkles className="w-3.5 h-3.5 mr-2" />
                Platform Karir #1 Indonesia
              </Badge>

              <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-tight mb-6 text-white">
                Jembatan Karir{" "}
                <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-blue-400">
                  Terbaik
                </span>
                <br />
                Untuk Generasi SMK
              </h1>

              <p className="text-lg md:text-xl text-slate-200 max-w-2xl leading-relaxed font-medium mb-12">
                Platform resmi BKK SMK yang menghubungkan talenta muda berbakat
                dengan ribuan peluang kerja dari perusahaan mitra terpercaya.
              </p>

              {heroButtons}

              {/* Stats with animation */}
              <motion.div
                className="grid grid-cols-3 gap-8 mt-16 pt-8 border-t border-white/10"
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
              >
                {statsData.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    variants={fadeInUp}
                    className="text-center md:text-left"
                  >
                    <div className="flex items-center justify-center md:justify-start gap-2">
                      <stat.icon className={`w-5 h-5 ${stat.color}`} />
                      <div className="text-2xl md:text-3xl font-black text-white">
                        {stat.value}
                      </div>
                    </div>
                    <div className="text-xs text-slate-300 uppercase tracking-wider mt-1">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Partners Section */}
        <section className="py-16 border-b border-slate-100 bg-linear-to-b from-slate-50 to-white">
          <div className="container mx-auto px-6">
            <p className="text-center text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] mb-12">
              Telah Bekerja Sama Dengan
            </p>
            <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20">
              {partners.map((partner, i) => (
                <motion.span
                  key={partner}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="text-base md:text-lg font-black tracking-tighter text-slate-400 hover:text-primary transition-all duration-300 cursor-default"
                >
                  {partner}
                </motion.span>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-24 border-b border-slate-100 bg-linear-to-br from-white via-slate-50/50 to-blue-50/30">
          <div className="container mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <Badge
                variant="secondary"
                className="mx-auto w-fit px-4 py-1.5 text-[10px] font-black uppercase tracking-widest"
              >
                Testimoni
              </Badge>
              <h2 className="text-4xl md:text-5xl font-black tracking-tight text-transparent bg-clip-text bg-linear-to-r from-slate-900 to-slate-600">
                Apa Kata Mereka?
              </h2>
              <p className="text-slate-500 text-lg">
                Ribuan alumni dan mitra perusahaan telah merasakan manfaatnya
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.id}
                  initial={{ opacity: 0, x: index === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                >
                  <Card
                    className={`rounded-3xl p-8 relative overflow-hidden group h-full ${
                      testimonial.type === "company"
                        ? "bg-white border-slate-100 shadow-lg"
                        : "bg-primary text-white shadow-xl shadow-primary/20"
                    }`}
                  >
                    <div className="absolute -top-10 -right-10 w-32 h-32 bg-current opacity-5 rounded-full blur-2xl group-hover:scale-150 transition-transform" />

                    <div className="relative z-10 space-y-6">
                      <div className="flex gap-1">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-5 h-5 ${
                              testimonial.type === "company"
                                ? "fill-primary text-primary"
                                : "fill-white text-white"
                            }`}
                          />
                        ))}
                      </div>

                      <blockquote className="text-lg md:text-xl leading-relaxed font-medium">
                        "{testimonial.quote}"
                      </blockquote>

                      <div className="flex items-center gap-4 pt-4 border-t border-current/10">
                        <div
                          className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-sm ${
                            testimonial.type === "company"
                              ? "bg-primary text-white"
                              : "bg-white/20 backdrop-blur-md text-white"
                          }`}
                        >
                          {testimonial.image}
                        </div>
                        <div>
                          <p className="font-bold">{testimonial.name}</p>
                          <p className="text-xs opacity-70 font-medium uppercase tracking-wider">
                            {testimonial.role} — {testimonial.company}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-24 bg-white border-b border-slate-100">
          <div className="container mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <Badge
                variant="secondary"
                className="mx-auto w-fit px-4 py-1.5 text-[10px] font-black uppercase tracking-widest"
              >
                Panduan
              </Badge>
              <h2 className="text-4xl md:text-5xl font-black tracking-tight text-transparent bg-clip-text bg-linear-to-r from-slate-900 to-slate-600">
                Bagaimana Cara Memulai?
              </h2>
              <p className="text-slate-500 text-lg">
                4 langkah mudah menuju karir impianmu
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {steps.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="group text-center"
                >
                  <div className="relative mb-6 inline-block">
                    <div className="w-24 h-24 bg-linear-to-br from-primary/10 to-primary/5 rounded-2xl flex items-center justify-center text-primary shadow-sm group-hover:bg-primary group-hover:text-white transition-all duration-300 mx-auto">
                      <item.icon className="w-10 h-10" />
                    </div>
                    <div className="absolute -top-3 -right-3 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-black text-sm shadow-lg">
                      {item.step}
                    </div>
                  </div>
                  <h4 className="text-xl font-bold mb-3 text-slate-900">
                    {item.title}
                  </h4>
                  <p className="text-slate-500 leading-relaxed max-w-xs mx-auto">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Recent Jobs Preview */}
        <section className="py-24 bg-linear-to-b from-white to-slate-50">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
              <div className="space-y-4">
                <Badge
                  variant="secondary"
                  className="w-fit px-4 py-1.5 text-[10px] font-black uppercase tracking-widest"
                >
                  Peluang Terbaru
                </Badge>
                <h2 className="text-4xl md:text-5xl font-black tracking-tight text-transparent bg-clip-text bg-linear-to-r from-slate-900 to-slate-600">
                  Lowongan Terkini
                </h2>
                <p className="text-slate-500 text-lg">
                  Temukan peluang karir terbaik untuk masa depanmu
                </p>
              </div>
              <Button
                variant="ghost"
                asChild
                className="font-bold text-primary gap-2 hover:gap-3 transition-all duration-300 group"
              >
                <Link href="/lowongan">
                  Lihat Semua Lowongan
                  <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>

            {error ? (
              <div className="text-center py-12">
                <div className="text-red-500 mb-4">⚠️ {error}</div>
                <Button onClick={fetchRecentJobs} variant="outline">
                  Coba Lagi
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {loading ? (
                  Array.from({ length: 3 }).map((_, i) => (
                    <JobSkeleton key={i} />
                  ))
                ) : recentJobs.length > 0 ? (
                  recentJobs.map((job, i) => (
                    <motion.div
                      key={job.id}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: i * 0.1 }}
                    >
                      <Card className="group rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden h-full bg-white hover:-translate-y-1">
                        <CardHeader className="pb-4">
                          <div className="flex justify-between items-start">
                            <div className="w-14 h-14 bg-linear-to-br from-primary/10 to-primary/5 rounded-xl flex items-center justify-center font-black text-primary text-xl group-hover:scale-110 transition-transform">
                              {job.perusahaan?.nama
                                ?.substring(0, 2)
                                .toUpperCase() || "??"}
                            </div>
                            <Badge
                              className={`${getJobTypeColor(job.tipe_pekerjaan)} border`}
                            >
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

                          {formatSalary(
                            job.gaji_minimal,
                            job.gaji_maksimal
                          ) && (
                            <div className="flex items-center gap-2 text-sm text-slate-600">
                              <DollarSign className="w-4 h-4 text-slate-400" />
                              <span className="font-medium text-green-600">
                                {formatSalary(
                                  job.gaji_minimal,
                                  job.gaji_maksimal
                                )}
                              </span>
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
                          <Button
                            asChild
                            variant="default"
                            className="w-full rounded-xl font-semibold group/btn"
                          >
                            <Link href={`/lowongan/${job.id}`}>
                              Lihat Detail
                            </Link>
                          </Button>
                        </CardFooter>
                      </Card>
                    </motion.div>
                  ))
                ) : (
                  <div className="col-span-full py-16 text-center">
                    <div className="text-slate-400 mb-4">📭</div>
                    <h3 className="text-lg font-semibold text-slate-800 mb-2">
                      Belum Ada Lowongan
                    </h3>
                    <p className="text-slate-500">
                      Saat ini belum ada lowongan tersedia. Silakan cek kembali
                      nanti.
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        {/* CTA Section */}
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
                    <h3 className="text-3xl md:text-4xl font-black tracking-tight">
                      Siap Memulai Karirmu?
                    </h3>
                    <p className="text-white/80 leading-relaxed max-w-sm">
                      Ribuan peluang kerja dari perusahaan mitra terbaik
                      menantimu. Daftar sekarang dan raih masa depan gemilang.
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
                    <h3 className="text-3xl md:text-4xl font-black tracking-tight">
                      Cari Talenta Terbaik?
                    </h3>
                    <p className="text-slate-600 leading-relaxed max-w-sm">
                      Dapatkan akses ke ribuan alumni SMK berkompetensi tinggi
                      yang siap berkontribusi bagi perusahaan Anda.
                    </p>
                  </div>
                  <Button
                    size="lg"
                    className="bg-primary hover:bg-primary/90 rounded-xl font-bold group/btn shadow-lg"
                    onClick={() => handleCtaClick(user ? "/dashboard/post-job" : "/register?type=company")}
                  >
                    Pasang Lowongan Sekarang
                    <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                  </Button>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-50 border-t border-slate-100">
        <div className="container mx-auto px-6 py-16">
          <div className="grid md:grid-cols-4 gap-12">
            <div className="md:col-span-2 space-y-6">
              <div className="flex items-center gap-2">
                <div className="bg-primary p-2.5 rounded-xl">
                  <GraduationCap className="text-white w-5 h-5" />
                </div>
                <span className="text-xl font-black tracking-tight text-slate-900">
                  BKK SMK
                </span>
              </div>
              <p className="text-sm text-slate-500 max-w-sm leading-relaxed">
                Bursa Kerja Khusus (BKK) adalah mitra strategis alumni SMK dalam
                merancang masa depan karir yang gemilang melalui penyediaan
                informasi dan bimbingan terpercaya.
              </p>
              <div className="flex gap-4">
                <Badge
                  variant="outline"
                  className="cursor-pointer hover:bg-primary/10 transition-colors"
                >
                  Facebook
                </Badge>
                <Badge
                  variant="outline"
                  className="cursor-pointer hover:bg-primary/10 transition-colors"
                >
                  Instagram
                </Badge>
                <Badge
                  variant="outline"
                  className="cursor-pointer hover:bg-primary/10 transition-colors"
                >
                  LinkedIn
                </Badge>
              </div>
            </div>

            <div className="space-y-4">
              <h5 className="text-[11px] font-black uppercase tracking-widest text-slate-900">
                Menu Utama
              </h5>
              <ul className="space-y-2 text-sm text-slate-500 font-medium">
                <li>
                  <Link
                    href="/"
                    className="hover:text-primary transition-colors"
                  >
                    Beranda
                  </Link>
                </li>
                <li>
                  <Link
                    href="/lowongan"
                    className="hover:text-primary transition-colors"
                  >
                    Cari Lowongan
                  </Link>
                </li>
                <li>
                  <Link
                    href="/perusahaan"
                    className="hover:text-primary transition-colors"
                  >
                    Perusahaan Mitra
                  </Link>
                </li>
                <li>
                  <Link
                    href="/tracer-study"
                    className="hover:text-primary transition-colors"
                  >
                    Tracer Study
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h5 className="text-[11px] font-black uppercase tracking-widest text-slate-900">
                Dukungan
              </h5>
              <ul className="space-y-2 text-sm text-slate-500 font-medium">
                <li className="hover:text-primary transition-colors cursor-pointer">
                  Pusat Bantuan
                </li>
                <li className="hover:text-primary transition-colors cursor-pointer">
                  Kebijakan Privasi
                </li>
                <li className="hover:text-primary transition-colors cursor-pointer">
                  Syarat & Ketentuan
                </li>
                <li className="hover:text-primary transition-colors cursor-pointer">
                  Hubungi Kami
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-100 mt-12 pt-8 text-center">
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
              &copy; {new Date().getFullYear()} BKK SMK. All rights reserved.
              Memberdayakan Lulusan SMK Indonesia.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}