// app/lowongan/page.tsx
import { Suspense } from "react";
import { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { Footer } from "@/components/home/Footer";
import { LowonganList } from "@/components/lowongan/LowonganList";
import { Briefcase, TrendingUp, Users, Building2, Sparkles, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Lowongan Pekerjaan | BKK SMK",
  description: "Temukan ribuan lowongan pekerjaan terbaik untuk alumni SMK dari perusahaan mitra terpercaya. Update lowongan setiap hari.",
  keywords: "lowongan kerja, bursa kerja, BKK SMK, karir, pekerjaan SMK, lulusan SMK",
  openGraph: {
    title: "Lowongan Pekerjaan | BKK SMK",
    description: "Temukan lowongan pekerjaan terbaik untuk alumni SMK",
    type: "website",
  },
};

async function getInitialLowongan() {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
  
  try {
    const res = await fetch(`${baseUrl}/api/lowongan?limit=10&page=1`, {
      next: { revalidate: 60 },
      cache: 'no-store'
    });
    
    if (!res.ok) throw new Error('Failed to fetch jobs');
    const json = await res.json();
    
    if (!json.success) {
      throw new Error(json.message || 'Failed to fetch jobs');
    }
    
    return {
      data: json.data || [],
      total: json.pagination?.total || 0,
    };
  } catch (error) {
    console.error('Failed to fetch jobs:', error);
    return { data: [], total: 0 };
  }
}

export default async function LowonganPage() {
  const { data: initialJobs, total } = await getInitialLowongan();

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
        
        <div className="relative container mx-auto px-4 py-20 md:py-28">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <Sparkles className="w-4 h-4 text-yellow-300" />
              <span className="text-sm font-medium text-white">Update Lowongan Setiap Hari</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Temukan Karir Impianmu
              <span className="block text-blue-200 mt-2">Bersama BKK SMK</span>
            </h1>
            
            <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto mb-8">
              Ribuan lowongan dari perusahaan terpercaya siap membantu Anda memulai karir profesional setelah lulus SMK.
            </p>
            
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                href="#lowongan"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-blue-600 rounded-xl font-semibold hover:shadow-lg transition-all hover:scale-105"
              >
                Lihat Lowongan
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/perusahaan"
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-700 text-white rounded-xl font-semibold hover:bg-blue-800 transition-all"
              >
                Lihat Perusahaan
              </Link>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 32L48 42.7C96 53.3 192 74.7 288 80C384 85.3 480 74.7 576 64C672 53.3 768 42.7 864 48C960 53.3 1056 74.7 1152 80C1248 85.3 1344 74.7 1392 69.3L1440 64V120H1392C1344 120 1248 120 1152 120C1056 120 960 120 864 120C768 120 672 120 576 120C480 120 384 120 288 120C192 120 96 120 48 120H0V32Z" fill="#F8FAFC"/>
          </svg>
        </div>
      </section>
      
      {/* Main Content */}
      <div className="container mx-auto px-4 py-12 md:py-16" id="lowongan">
        <Suspense fallback={<JobListSkeleton />}>
          <LowonganList initialJobs={initialJobs} totalJobs={total} />
        </Suspense>
      </div>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-16 mt-8">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Siap Memulai Karirmu?
          </h2>
          <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
            Jangan lewatkan kesempatan emas untuk bergabung dengan perusahaan-perusahaan terbaik
          </p>
          <Link
            href="/register"
            className="inline-flex items-center gap-2 px-8 py-3 bg-white text-blue-600 rounded-xl font-semibold hover:shadow-lg transition-all hover:scale-105"
          >
            Daftar Sekarang
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function JobListSkeleton() {
  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="h-12 bg-white rounded-xl animate-pulse shadow-sm" />
      <div className="h-4 w-48 bg-slate-200 rounded animate-pulse" />
      <div className="space-y-4">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="bg-white rounded-2xl p-6 animate-pulse shadow-sm">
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