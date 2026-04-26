
import { Suspense } from "react";
import { GraduationCap, Building2, Users, Award } from "lucide-react";
import Navbar from "@/components/Navbar";
import { HeroSection } from "@/components/home/HeroSection";
import { PartnersSection } from "@/components/home/PartnersSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { HowItWorksSection } from "@/components/home/HowItWorksSection";
import { RecentJobsSection } from "@/components/home/RecentJobsSection";
import { CTASection } from "@/components/home/CTASection";
import { Footer } from "@/components/home/Footer";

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
    type: "company" as const,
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
    type: "alumni" as const,
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-linear-to-b from-slate-50 via-white to-slate-50 font-sans">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <HeroSection statsData={statsData} />

        {/* Partners Section */}
        <PartnersSection partners={partners} />

        {/* Testimonials Section */}
        <TestimonialsSection testimonials={testimonials} />

        {/* How It Works Section */}
        <HowItWorksSection steps={steps} />

        {/* Recent Jobs Section - with Suspense for loading state */}
        <Suspense fallback={<RecentJobsSkeleton />}>
          <RecentJobsSection />
        </Suspense>

        {/* CTA Section */}
        <CTASection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

function RecentJobsSkeleton() {
  return (
    <section className="py-24 bg-linear-to-b from-white to-slate-50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
          <div className="space-y-4">
            <div className="h-4 w-24 bg-slate-200 rounded animate-pulse" />
            <div className="h-8 w-64 bg-slate-200 rounded animate-pulse" />
            <div className="h-4 w-48 bg-slate-200 rounded animate-pulse" />
          </div>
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
