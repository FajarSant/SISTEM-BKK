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

// Types
interface LowonganDetail {
  id: number;
  judul: string;
  deskripsi: string;
  persyaratan?: string;
  lokasi: string;
  tipe_pekerjaan: string;
  gaji_minimal?: number;
  gaji_maksimal?: number;
  tanggal_berakhir?: string;
  dibuat_pada: string;
  is_active: boolean;
  perusahaan?: {
    id: number;
    nama: string;
    logo?: string;
    alamat: string;
    email: string;
    telepon?: string;
    website?: string;
    deskripsi?: string;
  };
  jumlah_pelamar?: number;
}

// Fetch job detail di server
async function getLowonganDetail(id: string) {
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
function formatSalary(min?: number, max?: number) {
  if (!min && !max) return "Rp Negotiable";
  if (min && max) return `Rp ${min.toLocaleString()} - ${max.toLocaleString()}`;
  if (min) return `Rp ${min.toLocaleString()}+`;
  if (max) return `Up to Rp ${max.toLocaleString()}`;
  return "Rp Negotiable";
}

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("id-ID", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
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
function DetailSkeleton() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50">
      <Navbar />
      <main className="container mx-auto px-6 py-8 max-w-6xl">
        <div className="animate-pulse">
          <div className="h-6 w-32 bg-slate-200 rounded mb-6" />
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-2xl border p-6 md:p-8 space-y-4">
                <div className="flex justify-between">
                  <div className="h-6 w-24 bg-slate-200 rounded-full" />
                  <div className="h-6 w-32 bg-slate-200 rounded-full" />
                </div>
                <div className="h-8 w-3/4 bg-slate-200 rounded" />
                <div className="flex gap-4">
                  <div className="h-4 w-32 bg-slate-200 rounded" />
                  <div className="h-4 w-24 bg-slate-200 rounded" />
                </div>
              </div>
              <div className="bg-white rounded-2xl border p-6 md:p-8 space-y-4">
                <div className="h-6 w-40 bg-slate-200 rounded" />
                <div className="space-y-2">
                  <div className="h-4 w-full bg-slate-200 rounded" />
                  <div className="h-4 w-11/12 bg-slate-200 rounded" />
                  <div className="h-4 w-10/12 bg-slate-200 rounded" />
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-white rounded-2xl border p-6 space-y-4">
                <div className="h-10 w-full bg-slate-200 rounded-xl" />
                <div className="flex gap-3">
                  <div className="h-10 w-1/2 bg-slate-200 rounded-xl" />
                  <div className="h-10 w-1/2 bg-slate-200 rounded-xl" />
                </div>
              </div>
              <div className="bg-white rounded-2xl border p-6 space-y-4">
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

  const isExpired =
    lowongan.tanggal_berakhir &&
    new Date(lowongan.tanggal_berakhir) < new Date();
  const isActive = lowongan.is_active && !isExpired;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50">
      <Navbar />

      <main className="container mx-auto px-6 py-8 max-w-6xl">
        {/* Back Button */}
        <Link
          href="/lowongan"
          className="inline-flex items-center gap-2 text-slate-500 hover:text-primary transition-colors mb-6 group"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          Kembali ke daftar lowongan
        </Link>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content - Job Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Header Card */}
            <Card className="rounded-2xl border-slate-100 shadow-sm overflow-hidden">
              <div className="p-6 md:p-8">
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
                </div>

                <h1 className="text-2xl md:text-3xl lg:text-4xl font-black text-slate-900 mb-4">
                  {lowongan.judul}
                </h1>

                <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500">
                  <div className="flex items-center gap-1.5">
                    <Building2 className="w-4 h-4" />
                    {lowongan.perusahaan?.nama}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4" />
                    {lowongan.lokasi}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4" />
                    Diposting {formatDate(lowongan.dibuat_pada)}
                  </div>
                </div>
              </div>
            </Card>

            {/* Job Description */}
            <Card className="rounded-2xl border-slate-100 shadow-sm overflow-hidden">
              <div className="p-6 md:p-8 space-y-6">
                <div className="flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-primary" />
                  <h2 className="text-xl font-bold text-slate-900">
                    Deskripsi Pekerjaan
                  </h2>
                </div>
                <div className="prose prose-slate max-w-none">
                  <div
                    dangerouslySetInnerHTML={{
                      __html: lowongan.deskripsi.replace(/\n/g, "<br/>"),
                    }}
                  />
                </div>
              </div>
            </Card>

            {/* Requirements */}
            {lowongan.persyaratan && (
              <Card className="rounded-2xl border-slate-100 shadow-sm overflow-hidden">
                <div className="p-6 md:p-8 space-y-6">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-primary" />
                    <h2 className="text-xl font-bold text-slate-900">
                      Persyaratan
                    </h2>
                  </div>
                  <div className="prose prose-slate max-w-none">
                    <div
                      dangerouslySetInnerHTML={{
                        __html: lowongan.persyaratan.replace(/\n/g, "<br/>"),
                      }}
                    />
                  </div>
                </div>
              </Card>
            )}
          </div>

          {/* Sidebar - Job Info & Actions */}
          <div className="space-y-6">
            {/* Action Buttons */}
            <Card className="rounded-2xl border-slate-100 shadow-sm overflow-hidden sticky top-24">
              <div className="p-6 space-y-4">
                <ApplyButton jobId={lowongan.id} isActive={isActive} />
                <div className="flex gap-3">
                  <BookmarkButton jobId={lowongan.id} />
                  <ShareButton />
                </div>
              </div>
            </Card>

            {/* Job Info Card */}
            <Card className="rounded-2xl border-slate-100 shadow-sm overflow-hidden">
              <div className="p-6 space-y-4">
                <h3 className="font-bold text-slate-900 flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-primary" />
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
                    <span className="font-medium text-green-600">
                      {formatSalary(
                        lowongan.gaji_minimal,
                        lowongan.gaji_maksimal
                      )}
                    </span>
                  </div>

                  <Separator />

                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Lokasi</span>
                    <span className="font-medium text-slate-900">
                      {lowongan.lokasi}
                    </span>
                  </div>

                  <Separator />

                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Jumlah Pelamar</span>
                    <span className="font-medium text-slate-900">
                      {lowongan.jumlah_pelamar || 0} orang
                    </span>
                  </div>

                  {lowongan.tanggal_berakhir && (
                    <>
                      <Separator />
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-500">Batas Pendaftaran</span>
                        <span
                          className={`font-medium ${
                            isExpired ? "text-red-600" : "text-slate-900"
                          }`}
                        >
                          {formatDate(lowongan.tanggal_berakhir)}
                        </span>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </Card>

            {/* Company Info Card */}
            {lowongan.perusahaan && (
              <Card className="rounded-2xl border-slate-100 shadow-sm overflow-hidden">
                <div className="p-6 space-y-4">
                  <h3 className="font-bold text-slate-900 flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-primary" />
                    Tentang Perusahaan
                  </h3>

                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl flex items-center justify-center font-black text-primary text-xl">
                      {lowongan.perusahaan.nama.substring(0, 2).toUpperCase()}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-slate-900">
                        {lowongan.perusahaan.nama}
                      </h4>
                      <p className="text-xs text-slate-500 flex items-center gap-1">
                        <Mail className="w-3 h-3" />
                        {lowongan.perusahaan.email}
                      </p>
                    </div>
                  </div>

                  {lowongan.perusahaan.deskripsi && (
                    <p className="text-sm text-slate-600 line-clamp-3">
                      {lowongan.perusahaan.deskripsi}
                    </p>
                  )}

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
                      <Link
                        href={lowongan.perusahaan.website}
                        target="_blank"
                        className="flex items-center gap-2 text-primary hover:underline"
                      >
                        <Globe className="w-4 h-4" />
                        Kunjungi Website
                        <ExternalLink className="w-3 h-3" />
                      </Link>
                    )}
                  </div>

                  <Button
                    variant="outline"
                    asChild
                    className="w-full rounded-xl"
                  >
                    <Link href={`/perusahaan/${lowongan.perusahaan.id}`}>
                      Lihat Profil Perusahaan
                    </Link>
                  </Button>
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