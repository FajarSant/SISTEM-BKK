// app/page.tsx
import { Suspense, lazy, useMemo } from "react";
import Navbar from "@/components/Navbar";
import { HeroSection } from "@/components/home/HeroSection";
import { PartnersSection } from "@/components/home/PartnersSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { HowItWorksSection } from "@/components/home/HowItWorksSection";
import { CTASection } from "@/components/home/CTASection";
import { Footer } from "@/components/home/Footer";
import { StudyTrackerTable } from "@/components/home/StudyTrackerTable";
import { Badge } from "@/components/ui/badge";

// ✅ Tambahkan konfigurasi ISR
export const revalidate = 60;

// Lazy load RecentJobsSection for better performance
const RecentJobsSection = lazy(() => 
  import("@/components/home/RecentJobsSection").then(mod => ({ default: mod.RecentJobsSection }))
);

// Type definitions
type StatItem = {
  label: string;
  value: string;
  icon: "building2" | "users" | "award";
  color: string;
};

type StepItem = {
  step: string;
  title: string;
  desc: string;
};

type TestimonialItem = {
  id: number;
  name: string;
  role: string;
  company: string;
  quote: string;
  rating: number;
  image: string;
  type: "company" | "alumni";
};

// Static data
const statsData: StatItem[] = [
  {
    label: "Mitra Aktif",
    value: "500+",
    icon: "building2",
    color: "text-blue-600 dark:text-blue-400",
  },
  {
    label: "Siswa Terserap",
    value: "12K+",
    icon: "users",
    color: "text-green-600 dark:text-green-400",
  },
  {
    label: "Kepuasan",
    value: "98%",
    icon: "award",
    color: "text-purple-600 dark:text-purple-400",
  },
];

const partners: string[] = [
  "PT. Astra International",
  "PT. United Tractors",
  "PT. Telkom Indonesia",
  "PT. PLN (Persero)",
  "PT. Pertamina",
];

const steps: StepItem[] = [
  {
    step: "01",
    title: "Registrasi",
    desc: "Buat akun alumni dengan data diri dan riwayat sekolah yang valid.",
  },
  {
    step: "02",
    title: "Lengkapi Profil",
    desc: "Unggah CV, portofolio, dan sertifikat kompetensi terbaikmu.",
  },
  {
    step: "03",
    title: "Cari Lowongan",
    desc: "Temukan pekerjaan yang sesuai dengan bidang keahlianmu.",
  },
  {
    step: "04",
    title: "Apply & Kerja",
    desc: "Kirim lamaran dan pantau statusmu hingga penempatan kerja.",
  },
];

const testimonials: TestimonialItem[] = [
  {
    id: 1,
    name: "Bpk. Heru Prasetyo",
    role: "HR Manager",
    company: "PT. Manufaktur Indonesia",
    quote: "BKK SMK memberikan kemudahan yang luar biasa dalam mencari kandidat lulusan terbaik.",
    rating: 5,
    image: "HP",
    type: "company",
  },
  {
    id: 2,
    name: "Siti Nurhaliza",
    role: "Junior Web Developer",
    company: "PT. Tech Indonesia",
    quote: "Saya berhasil mendapatkan pekerjaan di bidang impian hanya satu bulan setelah lulus.",
    rating: 5,
    image: "SN",
    type: "alumni",
  },
];

export default function Home() {
  const memoizedStats = useMemo(() => statsData, []);
  const memoizedPartners = useMemo(() => partners, []);
  const memoizedTestimonials = useMemo(() => testimonials, []);
  const memoizedSteps = useMemo(() => steps, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 font-sans">
      <Navbar />

      <main className="flex-1">
        <HeroSection statsData={memoizedStats} />
        <PartnersSection partners={memoizedPartners} />
        
        {/* Study Tracker Section */}
        <section className="py-24 bg-white dark:bg-slate-900">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <Badge variant="outline" className="mb-4 text-sm">
                Tracker Studi & Karir
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                Pantau Perkembangan Alumni & Siswa
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
                Lacak status terkini dari alumni dan siswa, baik mereka sedang bekerja, 
                kuliah, atau melanjutkan pendidikan
              </p>
            </div>
            <StudyTrackerTable />
          </div>
        </section>

        <TestimonialsSection testimonials={memoizedTestimonials} />
        <HowItWorksSection steps={memoizedSteps} />

        <Suspense fallback={<RecentJobsSkeleton />}>
          <RecentJobsSection />
        </Suspense>

        <CTASection />
      </main>

      <Footer />
    </div>
  );
}

function RecentJobsSkeleton() {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-slate-50 dark:from-slate-900 dark:to-slate-950">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-4 mb-12 max-w-2xl mx-auto text-center">
          <div className="h-4 w-24 bg-slate-200 dark:bg-slate-700 rounded-full animate-pulse mx-auto" />
          <div className="h-8 w-64 bg-slate-200 dark:bg-slate-700 rounded-lg animate-pulse mx-auto" />
          <div className="h-4 w-48 bg-slate-200 dark:bg-slate-700 rounded animate-pulse mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }, (_, i) => (
            <div
              key={i}
              className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 p-6 animate-pulse"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 bg-slate-200 dark:bg-slate-700 rounded-xl" />
                <div className="h-6 w-20 bg-slate-200 dark:bg-slate-700 rounded-full" />
              </div>
              <div className="space-y-3">
                <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-3/4" />
                <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/2" />
                <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-2/3" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}