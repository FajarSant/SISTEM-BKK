import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import { HeroSection } from "@/components/home/HeroSection";
import { PartnersSection } from "@/components/home/PartnersSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { HowItWorksSection } from "@/components/home/HowItWorksSection";
import { RecentJobsSection } from "@/components/home/RecentJobsSection";
import { CTASection } from "@/components/home/CTASection";
import { Footer } from "@/components/home/Footer";


type StatItem = {
  label: string;
  value: string;
  icon: "building" | "users" | "award";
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


const statsData: StatItem[] = [
  {
    label: "Mitra Aktif",
    value: "500+",
    icon: "building",
    color: "text-blue-600",
  },
  {
    label: "Siswa Terserap",
    value: "12K+",
    icon: "users",
    color: "text-green-600",
  },
  {
    label: "Kepuasan",
    value: "98%",
    icon: "award",
    color: "text-purple-600",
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
    quote:
      "BKK SMK memberikan kemudahan yang luar biasa dalam mencari kandidat lulusan terbaik.",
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
      "Saya berhasil mendapatkan pekerjaan di bidang impian hanya satu bulan setelah lulus.",
    rating: 5,
    image: "SN",
    type: "alumni",
  },
];

/* =========================
   PAGE
========================= */

export default function Home() {
  return (
    <div className="min-h-screen bg-linear-to-b from-slate-50 via-white to-slate-50 font-sans">
      
      <Navbar />

      <main className="flex-1">

        {/* HERO */}
        <HeroSection statsData={statsData} />

        {/* PARTNERS */}
        <PartnersSection partners={partners} />

        {/* TESTIMONIALS */}
        <TestimonialsSection testimonials={testimonials} />

        {/* HOW IT WORKS */}
        <HowItWorksSection steps={steps} />

        {/* RECENT JOBS */}
        <Suspense fallback={<RecentJobsSkeleton />}>
          <RecentJobsSection />
        </Suspense>

        {/* CTA */}
        <CTASection />

      </main>

      <Footer />
    </div>
  );
}

/* =========================
   SKELETON
========================= */

function RecentJobsSkeleton() {
  return (
    <section className="py-24 bg-linear-to-b from-white to-slate-50">
      <div className="container mx-auto px-6">

        <div className="space-y-4 mb-12">
          <div className="h-4 w-24 bg-slate-200 rounded animate-pulse" />
          <div className="h-8 w-64 bg-slate-200 rounded animate-pulse" />
          <div className="h-4 w-48 bg-slate-200 rounded animate-pulse" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="bg-white rounded-2xl border border-slate-100 p-6 animate-pulse"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 bg-slate-200 rounded-xl" />
                <div className="h-6 w-20 bg-slate-200 rounded-full" />
              </div>
              <div className="h-6 bg-slate-200 rounded w-3/4 mb-3" />
              <div className="h-4 bg-slate-200 rounded w-1/2 mb-2" />
              <div className="h-4 bg-slate-200 rounded w-2/3" />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}