// src/app/(public)/lowongan/[id]/page.tsx
import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  Building2,
  MapPin,
  Clock,
  Briefcase,
  CheckCircle,
  AlertCircle,
  ExternalLink,
  Phone,
  Mail,
  Globe,
  ArrowLeft,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Footer } from "@/components/home/Footer";
import { ApplyButton } from "@/components/lowongan/ApplyButton";
import { BookmarkButton } from "@/components/lowongan/BookmarkButton";
import { ShareButton } from "@/components/lowongan/ShareButton";

// Types sesuai API response
interface Perusahaan {
  id: string;
  nama: string;
  logo?: string | null;
  alamat?: string | null;
  email?: string | null;
  telepon?: string | null;
  website?: string | null;
  deskripsi?: string | null;
}

interface LowonganDetail {
  id: string;
  judul: string;
  deskripsi: string;
  persyaratan?: string | null;
  lokasi: string | null;
  tipe_pekerjaan: string;
  gaji_minimal?: number | null;
  gaji_maksimal?: number | null;
  tanggal_berakhir?: string | null;
  dibuat_pada: string;
  sisa_hari?: number | null;
  is_expired?: boolean;
  is_active: boolean;
  perusahaan?: Perusahaan | null;
}

// Fetch job detail di server
async function getLowonganDetail(id: string): Promise<LowonganDetail | null> {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

  try {
    const res = await fetch(`${baseUrl}/api/lowongan/${id}`, {
      next: { revalidate: 60 },
    });

    if (!res.ok) {
      if (res.status === 404) return null;
      throw new Error("Failed to fetch job detail");
    }

    const json = await res.json();
    return json.success ? json.data : null;
  } catch (error) {
    console.error("Failed to fetch job detail:", error);
    return null;
  }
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

// Loading Skeleton
function DetailSkeleton() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50">
      <Navbar />
      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="animate-pulse">
          <div className="h-6 w-32 bg-slate-200 rounded mb-6" />
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-2xl p-6 space-y-4">
                <div className="flex justify-between">
                  <div className="h-6 w-24 bg-slate-200 rounded-full" />
                </div>
                <div className="h-8 w-3/4 bg-slate-200 rounded" />
                <div className="flex gap-4">
                  <div className="h-4 w-32 bg-slate-200 rounded" />
                  <div className="h-4 w-24 bg-slate-200 rounded" />
                </div>
              </div>
              <div className="bg-white rounded-2xl p-6 space-y-4">
                <div className="h-6 w-40 bg-slate-200 rounded" />
                <div className="space-y-2">
                  <div className="h-4 w-full bg-slate-200 rounded" />
                  <div className="h-4 w-11/12 bg-slate-200 rounded" />
                  <div className="h-4 w-10/12 bg-slate-200 rounded" />
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-6 space-y-4">
                <div className="h-10 w-full bg-slate-200 rounded-xl" />
                <div className="flex gap-3">
                  <div className="h-10 w-1/2 bg-slate-200 rounded-xl" />
                  <div className="h-10 w-1/2 bg-slate-200 rounded-xl" />
                </div>
              </div>
              <div className="bg-white rounded-2xl p-6 space-y-4">
                <div className="h-6 w-32 bg-slate-200 rounded" />
                <div className="space-y-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="flex justify-between">
                      <div className="h-4 w-24 bg-slate-200 rounded" />
                      <div className="h-4 w-20 bg-slate-200 rounded" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

// Main Page Component
interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function LowonganDetailPage({ params }: PageProps) {
  const { id } = await params;
  const lowongan = await getLowonganDetail(id);

  if (!lowongan) {
    notFound();
  }

  const isExpired = lowongan.is_expired || false;
  const isActive = lowongan.is_active && !isExpired;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50">
      <Navbar />

      <main className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Back Button */}
        <Link
          href="/lowongan"
          className="inline-flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors mb-6 group"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          Kembali ke daftar lowongan
        </Link>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content - Job Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Header Card */}
            <Card className="rounded-2xl border shadow-sm overflow-hidden">
              <div className="p-6">
                <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
                  <Badge className={getJobTypeColor(lowongan.tipe_pekerjaan)}>
                    {getJobTypeLabel(lowongan.tipe_pekerjaan)}
                  </Badge>
                  {!isActive && (
                    <Badge variant="destructive" className="gap-1">
                      <AlertCircle className="w-3 h-3" />
                      Lowongan Ditutup
                    </Badge>
                  )}
                  {lowongan.sisa_hari &&
                    lowongan.sisa_hari <= 7 &&
                    lowongan.sisa_hari > 0 &&
                    isActive && (
                      <Badge
                        variant="outline"
                        className="gap-1 bg-yellow-50 text-yellow-700"
                      >
                        <Clock className="w-3 h-3" />
                        Segera berakhir
                      </Badge>
                    )}
                </div>

                <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                  {lowongan.judul}
                </h1>

                <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500">
                  <div className="flex items-center gap-1.5">
                    <Building2 className="w-4 h-4" />
                    {lowongan.perusahaan?.nama || "Perusahaan Mitra"}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4" />
                    {lowongan.lokasi || "-"}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4" />
                    Diposting {formatDate(lowongan.dibuat_pada)}
                  </div>
                </div>
              </div>
            </Card>

            {/* Job Description */}
            <Card className="rounded-2xl border shadow-sm overflow-hidden">
              <div className="p-6 space-y-4">
                <div className="flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-blue-600" />
                  <h2 className="text-xl font-bold text-slate-900">
                    Deskripsi Pekerjaan
                  </h2>
                </div>
                <div className="whitespace-pre-wrap text-slate-600 leading-relaxed">
                  {lowongan.deskripsi}
                </div>
              </div>
            </Card>

            {/* Requirements */}
            {lowongan.persyaratan && (
              <Card className="rounded-2xl border shadow-sm overflow-hidden">
                <div className="p-6 space-y-4">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-blue-600" />
                    <h2 className="text-xl font-bold text-slate-900">
                      Persyaratan
                    </h2>
                  </div>
                  <div className="whitespace-pre-wrap text-slate-600 leading-relaxed">
                    {lowongan.persyaratan}
                  </div>
                </div>
              </Card>
            )}
          </div>

          {/* Sidebar - Job Info & Actions */}
          <div className="space-y-6">
            {/* Action Buttons */}
            <Card className="rounded-2xl border shadow-sm overflow-hidden sticky top-24">
              <div className="p-6 space-y-4">
                <ApplyButton
                  jobId={lowongan.id}
                  isActive={isActive}
                  judul={lowongan.judul}
                  perusahaan={lowongan.perusahaan?.nama}
                  websitePerusahaan={lowongan.perusahaan?.website}
                  emailPerusahaan={lowongan.perusahaan?.email}
                />
                <div className="flex gap-3">
                  <BookmarkButton jobId={lowongan.id} />
                  <ShareButton
                    judul={lowongan.judul}
                    perusahaan={lowongan.perusahaan?.nama}
                  />
                </div>
              </div>
            </Card>
            {/* Job Info Card */}
            <Card className="rounded-2xl border shadow-sm overflow-hidden">
              <div className="p-6 space-y-4">
                <h3 className="font-bold text-slate-900 flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-blue-600" />
                  Informasi Lowongan
                </h3>

                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Tipe Pekerjaan</span>
                    <span className="font-medium text-slate-900">
                      {getJobTypeLabel(lowongan.tipe_pekerjaan)}
                    </span>
                  </div>

                  <Separator />

                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Gaji</span>
                    <span className="font-medium text-emerald-600">
                      {formatSalary(
                        lowongan.gaji_minimal,
                        lowongan.gaji_maksimal,
                      )}
                    </span>
                  </div>

                  <Separator />

                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Lokasi</span>
                    <span className="font-medium text-slate-900">
                      {lowongan.lokasi || "-"}
                    </span>
                  </div>

                  {lowongan.tanggal_berakhir && (
                    <>
                      <Separator />
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-500">
                          Batas Pendaftaran
                        </span>
                        <span
                          className={`font-medium ${
                            isExpired ? "text-red-600" : "text-slate-900"
                          }`}
                        >
                          {formatDate(lowongan.tanggal_berakhir)}
                          {lowongan.sisa_hari &&
                            lowongan.sisa_hari > 0 &&
                            !isExpired && (
                              <span className="text-xs text-slate-400 ml-1">
                                ({lowongan.sisa_hari} hari lagi)
                              </span>
                            )}
                        </span>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </Card>

            {lowongan.perusahaan && (
              <Card className="rounded-2xl border shadow-sm overflow-hidden">
                <div className="p-6 space-y-4">
                  {/* Header */}
                  <h3 className="font-bold text-slate-900 flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-blue-600" />
                    Tentang Perusahaan
                  </h3>

                  {/* Logo / Initial */}
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl flex items-center justify-center font-bold text-blue-600 text-lg">
                      {lowongan.perusahaan.nama
                        ?.substring(0, 2)
                        .toUpperCase() || "PT"}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-slate-900">
                        {lowongan.perusahaan.nama}
                      </h4>
                      {lowongan.perusahaan.email && (
                        <p className="text-xs text-slate-500 flex items-center gap-1">
                          <Mail className="w-3 h-3" />
                          {lowongan.perusahaan.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Deskripsi Perusahaan */}
                  {lowongan.perusahaan.deskripsi && (
                    <p className="text-sm text-slate-600 line-clamp-3">
                      {lowongan.perusahaan.deskripsi}
                    </p>
                  )}

                  {/* Kontak Perusahaan */}
                  <div className="space-y-2 text-sm">
                    {lowongan.perusahaan.telepon && (
                      <div className="flex items-center gap-2 text-slate-600">
                        <Phone className="w-4 h-4 text-slate-400" />
                        {lowongan.perusahaan.telepon}
                      </div>
                    )}
                    {lowongan.perusahaan.alamat && (
                      <div className="flex items-center gap-2 text-slate-600">
                        <MapPin className="w-4 h-4 text-slate-400" />
                        {lowongan.perusahaan.alamat}
                      </div>
                    )}
                    {lowongan.perusahaan.website && (
                      <div className="flex items-center gap-2 text-slate-600">
                        <Globe className="w-4 h-4 text-slate-400" />
                        <a
                          href={lowongan.perusahaan.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:underline break-all"
                        >
                          {lowongan.perusahaan.website}
                        </a>
                      </div>
                    )}
                  </div>

                  {/* Tombol Aksi */}
                  <div className="flex gap-3">
                    {lowongan.perusahaan.website && (
                      <a
                        href={lowongan.perusahaan.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1"
                      >
                        <Button
                          variant="outline"
                          className="w-full rounded-xl gap-2"
                        >
                          <Globe className="w-4 h-4" />
                          Kunjungi Website
                        </Button>
                      </a>
                    )}
                    <Link
                      href={`/perusahaan/${lowongan.perusahaan.id}`}
                      className="flex-1"
                    >
                      <Button variant="outline" className="w-full rounded-xl">
                        Lihat Profil
                      </Button>
                    </Link>
                  </div>
                </div>
              </Card>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
