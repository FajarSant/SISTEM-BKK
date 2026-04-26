import { Suspense } from "react";
import { Metadata } from "next";
import Navbar from "@/components/Navbar";
import { Footer } from "@/components/home/Footer";
import { LowonganList } from "@/components/lowongan/LowonganList";
import { LowonganHero } from "@/components/lowongan/LowonganHero";
import { LowonganFilter } from "@/components/lowongan/LowonganFilter";

export const metadata: Metadata = {
  title: "Lowongan Pekerjaan | BKK SMK",
  description: "Temukan ribuan lowongan pekerjaan terbaik untuk alumni SMK dari perusahaan mitra terpercaya.",
  keywords: "lowongan kerja, bursa kerja, BKK SMK, karir, pekerjaan SMK",
};

async function getInitialLowongan() {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
  
  try {
    const res = await fetch(`${baseUrl}/api/lowongan?limit=10&is_active=true`, {
      next: { revalidate: 60 },
    });
    
    if (!res.ok) throw new Error('Failed to fetch jobs');
    const json = await res.json();
    
    return {
      data: json.success ? json.data : [],
      total: json.pagination?.total || 0,
    };
  } catch (error) {
    console.error('Failed to fetch jobs:', error);
    return { data: [], total: 0 };
  }
}

const jobTypes = [
  { value: "FULLTIME", label: "Full Time", color: "bg-green-100 text-green-700" },
  { value: "PARTTIME", label: "Part Time", color: "bg-blue-100 text-blue-700" },
  { value: "MAGANG", label: "Magang", color: "bg-purple-100 text-purple-700" },
  { value: "KONTRAK", label: "Kontrak", color: "bg-orange-100 text-orange-700" },
  { value: "FREELANCE", label: "Freelance", color: "bg-yellow-100 text-yellow-700" },
];

export default async function LowonganPage() {
  const { data: initialJobs, total } = await getInitialLowongan();

  return (
    <div className="min-h-screen bg-linear-to-b from-slate-50 via-white to-slate-50">
      <Navbar />
      <LowonganHero />
      
      <div className="container mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-4 gap-8">
          <aside className="lg:col-span-1">
            <Suspense fallback={<FilterSkeleton />}>
              <LowonganFilter
                jobTypes={jobTypes} 
                totalJobs={total}
              />
            </Suspense>
          </aside>

          <main className="lg:col-span-3 space-y-6">
            <Suspense fallback={<JobListSkeleton />}>
              <LowonganList initialJobs={initialJobs} totalJobs={total} />
            </Suspense>
          </main>
        </div>
      </div>

      <Footer />
    </div>
  );
}

function FilterSkeleton() {
  return (
    <div className="sticky top-24 space-y-6 animate-pulse">
      <div className="bg-white rounded-2xl border p-6">
        <div className="h-4 w-24 bg-slate-200 rounded mb-6" />
        <div className="space-y-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="w-4 h-4 bg-slate-200 rounded" />
              <div className="h-4 w-20 bg-slate-200 rounded" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function JobListSkeleton() {
  return (
    <div className="space-y-6">
      <div className="h-12 bg-white rounded-2xl animate-pulse" />
      <div className="grid gap-6">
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
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}