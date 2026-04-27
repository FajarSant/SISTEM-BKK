// src/app/(public)/tentang/page.tsx
import { Metadata } from "next";
import Link from "next/link";
import {
  Building2,
  Users,
  Briefcase,
  Award,
  CheckCircle,
  Target,
  Heart,
  Shield,
  Clock,
  GraduationCap,
  Globe,
  Sparkles,
  ArrowRight,
  TrendingUp,
  Zap,
  Star
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/Navbar";
import { Footer } from "@/components/home/Footer";

export const metadata: Metadata = {
  title: "Tentang Kami | BKK SMK Career Hub",
  description: "Platform penghubung siswa SMK dengan perusahaan mitra untuk mewujudkan karir impian. Terpercaya oleh 500+ perusahaan dan 10.000+ siswa.",
  keywords: "tentang BKK SMK, platform karir SMK, bursa kerja SMK",
  openGraph: {
    title: "Tentang BKK SMK Career Hub",
    description: "Platform penghubung siswa SMK dengan perusahaan mitra terpercaya",
    type: "website",
  },
};

// Data
const stats = [
  { icon: Building2, value: "500+", label: "Perusahaan Mitra", description: "Perusahaan terpercaya dari berbagai industri" },
  { icon: Users, value: "10.000+", label: "Siswa Terdaftar", description: "Siswa SMK aktif mencari peluang karir" },
  { icon: Briefcase, value: "2.500+", label: "Lowongan Tersedia", description: "Kesempatan kerja setiap bulannya" },
  { icon: Award, value: "95%", label: "Tingkat Kepuasan", description: "Pengguna merekomendasikan layanan kami" }
];

const values = [
  { icon: Heart, title: "Integritas", desc: "Kami menjunjung tinggi kejujuran dan transparansi dalam setiap layanan." },
  { icon: Target, title: "Inovasi", desc: "Terus berinovasi untuk memberikan pengalaman terbaik bagi pengguna." },
  { icon: Users, title: "Kolaborasi", desc: "Bekerja sama dengan sekolah dan industri untuk hasil optimal." },
  { icon: Shield, title: "Kepercayaan", desc: "Melindungi data dan memberikan layanan yang dapat diandalkan." }
];

const features = [
  { icon: GraduationCap, title: "Koneksi SMK - Industri", desc: "Mempertemukan siswa SMK dengan perusahaan mitra yang sesuai dengan kompetensi keahlian." },
  { icon: Briefcase, title: "Lowongan Terkurasi", desc: "Setiap lowongan diseleksi untuk memastikan kualitas dan kesesuaian dengan lulusan SMK." },
  { icon: Clock, title: "Proses Cepat & Mudah", desc: "Sistem aplikasi online yang memudahkan siswa melamar pekerjaan." },
  { icon: Globe, title: "Jangkauan Nasional", desc: "Terhubung dengan perusahaan dari berbagai daerah di Indonesia." }
];

const faqs = [
  { q: "Apa itu BKK SMK Career Hub?", a: "Platform digital yang menghubungkan siswa SMK dengan perusahaan mitra untuk memudahkan pencarian kerja dan magang." },
  { q: "Apakah layanan ini gratis?", a: "Ya, layanan ini sepenuhnya gratis untuk siswa SMK. Kami berkomitmen membantu lulusan SMK mendapatkan karir terbaik." },
  { q: "Bagaimana cara mendaftar?", a: "Cukup klik tombol 'Daftar Sekarang' dan ikuti proses registrasi. Setelah itu Anda dapat langsung mencari dan melamar lowongan." },
  { q: "Apakah data saya aman?", a: "Kami menjaga kerahasiaan data pengguna dengan standar keamanan tertinggi. Data hanya digunakan untuk keperluan rekrutmen." }
];

const team = [
  { name: "Ahmad Fauzi", role: "Project Manager", bio: "Memimpin pengembangan platform dengan pengalaman 10+ tahun di tech industry." },
  { name: "Siti Nurjanah", role: "Lead Developer", bio: "Full-stack developer yang berfokus pada pengalaman pengguna yang optimal." },
  { name: "Budi Santoso", role: "Product Designer", bio: "Desainer produk dengan passion menciptakan antarmuka yang intuitif." },
  { name: "Dewi Lestari", role: "Customer Success", bio: "Memastikan setiap pengguna mendapatkan dukungan terbaik dari tim kami." }
];

// Avatar Component
function Avatar({ name }: { name: string }) {
  const initial = name.charAt(0).toUpperCase();
  const colors = ["#2563EB", "#3B82F6", "#1D4ED8", "#60A5FA", "#06B6D4", "#0284C7"];
  const color = colors[name.length % colors.length];
  
  return (
    <div 
      className="w-20 h-20 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4 shadow-lg"
      style={{ backgroundColor: color }}
    >
      {initial}
    </div>
  );
}

export default function TentangPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50">
      <Navbar />

      {/* Hero Section - SAME STYLE AS LOWONGAN PAGE */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
        
        <div className="relative container mx-auto px-4 py-20 md:py-28">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <Sparkles className="w-4 h-4 text-yellow-300" />
              <span className="text-sm font-medium text-white">Platform Penghubung SMK & Industri</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Kenali Lebih Dekat
              <span className="block text-blue-200 mt-2">BKK SMK Career Hub</span>
            </h1>
            
            <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto mb-8">
              Platform penghubung siswa SMK dengan perusahaan mitra untuk mewujudkan karir impian.
            </p>
            
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                href="#tentang"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-blue-600 rounded-xl font-semibold hover:shadow-lg transition-all hover:scale-105"
              >
                Pelajari Lebih Lanjut
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/lowongan"
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-700 text-white rounded-xl font-semibold hover:bg-blue-800 transition-all"
              >
                Lihat Lowongan
              </Link>
            </div>
          </div>
        </div>
        
        {/* Wave SVG - SAME AS LOWONGAN PAGE */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 32L48 42.7C96 53.3 192 74.7 288 80C384 85.3 480 74.7 576 64C672 53.3 768 42.7 864 48C960 53.3 1056 74.7 1152 80C1248 85.3 1344 74.7 1392 69.3L1440 64V120H1392C1344 120 1248 120 1152 120C1056 120 960 120 864 120C768 120 672 120 576 120C480 120 384 120 288 120C192 120 96 120 48 120H0V32Z" fill="#F8FAFC"/>
          </svg>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12 md:py-16" id="tentang">
        
        {/* Stats Section - Card Style */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-16">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center p-4 md:p-6 border-0 shadow-lg hover:shadow-xl transition-all group">
              <CardContent className="p-0">
                <div className="w-12 h-12 md:w-14 md:h-14 bg-blue-50 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                  <stat.icon className="w-6 h-6 md:w-7 md:h-7 text-blue-600" />
                </div>
                <p className="text-xl md:text-2xl font-bold text-slate-900">{stat.value}</p>
                <p className="text-xs md:text-sm font-semibold text-slate-700 mt-1">{stat.label}</p>
                <p className="text-[10px] md:text-xs text-slate-400 mt-1">{stat.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Visi & Misi */}
        <div className="grid md:grid-cols-2 gap-6 md:gap-8 mb-16">
          <Card className="p-6 md:p-8 border-0 shadow-lg hover:shadow-xl transition-all group">
            <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Target className="w-7 h-7 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">Visi Kami</h2>
            <p className="text-slate-500 leading-relaxed">
              Menjadi platform terdepan di Indonesia yang menghubungkan lulusan SMK dengan industri, 
              menciptakan ekosistem ketenagakerjaan yang adaptif dan berkelanjutan.
            </p>
          </Card>

          <Card className="p-6 md:p-8 border-0 shadow-lg hover:shadow-xl transition-all group">
            <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <CheckCircle className="w-7 h-7 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">Misi Kami</h2>
            <ul className="space-y-2 text-slate-500">
              <li className="flex gap-2 items-start">
                <span className="text-blue-500">•</span> Mempermudah akses informasi lowongan kerja
              </li>
              <li className="flex gap-2 items-start">
                <span className="text-blue-500">•</span> Menjembatani kebutuhan industri dengan kompetensi lulusan
              </li>
              <li className="flex gap-2 items-start">
                <span className="text-blue-500">•</span> Meningkatkan kualitas penempatan kerja
              </li>
              <li className="flex gap-2 items-start">
                <span className="text-blue-500">•</span> Membangun kemitraan strategis dengan perusahaan
              </li>
            </ul>
          </Card>
        </div>

        {/* Nilai Kami */}
        <div className="mb-16">
          <div className="text-center mb-10">
            <Badge className="mb-4 bg-blue-100 text-blue-700 border-0">
              <Star className="w-3 h-3 mr-1" />
              Nilai Perusahaan
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">Nilai yang Kami Anut</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              Prinsip-prinsip yang menjadi fondasi dalam setiap langkah kami
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {values.map((val, index) => (
              <Card key={index} className="text-center p-6 border-0 shadow-lg hover:shadow-xl transition-all group h-full">
                <CardContent className="p-0">
                  <div className="w-14 h-14 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <val.icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="font-bold text-lg text-slate-900 mb-2">{val.title}</h3>
                  <p className="text-sm text-slate-500">{val.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Keunggulan Platform */}
        <div className="mb-16">
          <div className="text-center mb-10">
            <Badge className="mb-4 bg-blue-100 text-blue-700 border-0">
              <Zap className="w-3 h-3 mr-1" />
              Keunggulan
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">Kenapa Memilih Kami?</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              Platform yang dirancang khusus untuk memenuhi kebutuhan siswa SMK dan perusahaan mitra
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feat, index) => (
              <Card key={index} className="text-center p-6 border-0 shadow-lg hover:shadow-xl transition-all group h-full">
                <CardContent className="p-0">
                  <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <feat.icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="font-bold text-lg text-slate-900 mb-2">{feat.title}</h3>
                  <p className="text-sm text-slate-500">{feat.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Tim Kami */}
        <div className="mb-16">
          <div className="text-center mb-10">
            <Badge className="mb-4 bg-blue-100 text-blue-700 border-0">
              <Users className="w-3 h-3 mr-1" />
              Tim Kami
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">Dibalik Layar</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              Para profesional yang berdedikasi untuk memberikan layanan terbaik
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <Card key={index} className="text-center p-6 border-0 shadow-lg hover:shadow-xl transition-all group h-full">
                <CardContent className="p-0">
                  <Avatar name={member.name} />
                  <h3 className="font-bold text-lg text-slate-900">{member.name}</h3>
                  <p className="text-sm text-blue-600 font-semibold mb-2">{member.role}</p>
                  <p className="text-xs text-slate-500">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mb-16">
          <div className="text-center mb-10">
            <Badge className="mb-4 bg-blue-100 text-blue-700 border-0">
              <TrendingUp className="w-3 h-3 mr-1" />
              FAQ
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">Pertanyaan Umum</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              Jawaban atas pertanyaan yang sering diajukan
            </p>
          </div>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <Card key={index} className="p-6 border-0 shadow-md hover:shadow-lg transition-all">
                <h3 className="font-bold text-lg text-slate-900 mb-2">{faq.q}</h3>
                <p className="text-slate-500">{faq.a}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section - SAME STYLE AS LOWONGAN PAGE */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Siap Memulai Karirmu?
          </h2>
          <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
            Bergabunglah dengan ribuan siswa SMK yang sudah menemukan lowongan impian mereka.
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