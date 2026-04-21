'use client';

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Briefcase,
  Users,
  Building2,
  Trophy,
  ChevronRight,
  GraduationCap,
  ShieldCheck,
  BarChart3,
  ArrowRight,
  Sparkles,
  Star,
  CheckCircle2,
  HelpCircle,
  FileText,
  UserCheck,
  Search,
  MapPin,
  Calendar,
  Clock
} from "lucide-react";

import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter
} from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import Navbar from "@/components/Navbar";

export default function Home() {
  const [recentJobs, setRecentJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRecentJobs();
  }, []);

  const fetchRecentJobs = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/lowongan?limit=3');
      const json = await res.json();
      if (json.success) {
        setRecentJobs(json.data.slice(0, 3));
      }
    } catch (error) {
      console.error("Failed to fetch jobs:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-slate-950 font-sans">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section - Clean & Modern */}
        <section className="relative min-h-[600px] lg:min-h-[700px] overflow-hidden">
          {/* Background Image with Overlay */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/hero_career_smk_1776783637245.png"
              alt="Career Background"
              fill
              className="object-cover object-center"
              priority
            />
            {/* Dark/Light Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-slate-900/40 dark:from-slate-950 dark:via-slate-950/90 dark:to-slate-950/60" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          </div>

          {/* Abstract Decorations */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl z-0" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl z-0" />
          <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:60px_60px]" />

          <div className="container mx-auto px-6 py-24 lg:py-32 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="max-w-3xl"
            >
              <Badge variant="outline" className="mb-6 py-1.5 px-5 border-primary/30 text-primary bg-primary/10 backdrop-blur-sm font-black uppercase tracking-widest text-[10px] rounded-full">
                <Sparkles className="w-3.5 h-3.5 mr-2" />
                Platform Karir #1 SMK
              </Badge>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tight leading-tight mb-6 text-white">
                Jembatan Karir{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">
                  Terbaik
                </span>
                <br />
                Untuk Alumni SMK
              </h1>
              <p className="text-lg text-slate-200 max-w-xl leading-relaxed font-medium mb-8">
                Platform resmi BKK SMK untuk menghubungkan talenta muda berbakat
                dengan ribuan peluang kerja di perusahaan mitra terpercaya.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="h-14 px-8 rounded-2xl font-bold shadow-2xl shadow-primary/30 transition-all hover:scale-105 bg-primary hover:bg-primary/90">
                  <Link href="/lowongan" className="gap-2">
                    Eksplor Lowongan <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="h-14 px-8 rounded-2xl font-bold bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-white/20 transition-all hover:scale-105">
                  <Link href="/register">Mulai Daftar</Link>
                </Button>
              </div>

              {/* Stats */}
              <div className="flex flex-wrap gap-8 mt-12 pt-4 border-t border-white/10">
                <div>
                  <div className="text-2xl font-black text-white">500+</div>
                  <div className="text-xs text-slate-300 uppercase tracking-wider">Mitra Aktif</div>
                </div>
                <div>
                  <div className="text-2xl font-black text-white">12K+</div>
                  <div className="text-xs text-slate-300 uppercase tracking-wider">Siswa Terserap</div>
                </div>
                <div>
                  <div className="text-2xl font-black text-white">98%</div>
                  <div className="text-xs text-slate-300 uppercase tracking-wider">Kepuasan</div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
        {/* Testimonials Section */}
        <section className="py-20 border-b border-slate-100 dark:border-slate-800">
          <div className="container mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
              <Badge variant="secondary" className="mx-auto w-fit px-4 py-1.5 text-[10px] font-black uppercase tracking-widest">
                Kisah Sukses
              </Badge>
              <h2 className="text-3xl md:text-4xl font-black tracking-tight text-slate-900 dark:text-white">
                Apa Kata Mereka?
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <Card className="rounded-[2rem] border-none bg-slate-50 dark:bg-slate-800/50 p-8 relative overflow-hidden group h-full">
                  <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/5 rounded-full blur-2xl group-hover:scale-150 transition-transform" />
                  <div className="relative z-10 space-y-6">
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                      ))}
                    </div>
                    <blockquote className="text-lg font-medium leading-relaxed italic text-slate-700 dark:text-slate-300">
                      "BKK SMK memberikan kemudahan yang luar biasa dalam mencari kandidat
                      lulusan terbaik. Sistemnya yang terintegrasi membantu kami melakukan
                      screening dengan lebih cepat dan akurat."
                    </blockquote>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center font-black text-white text-sm">
                        HP
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 dark:text-white">Bpk. Heru Prasetyo</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 font-medium uppercase tracking-widest">
                          HR Manager — PT. Manufaktur Indonesia
                        </p>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <Card className="rounded-[2rem] bg-primary text-white p-8 relative overflow-hidden group h-full">
                  <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/5 rounded-full blur-2xl group-hover:scale-150 transition-transform" />
                  <div className="relative z-10 space-y-6">
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-white text-white" />
                      ))}
                    </div>
                    <blockquote className="text-lg font-medium leading-relaxed italic">
                      "Berkat bimbingan karir dan informasi lowongan di BKK SMK, saya
                      berhasil mendapatkan pekerjaan di bidang impian saya hanya satu
                      bulan setelah lulus sekolah."
                    </blockquote>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center font-black text-white text-sm">
                        SN
                      </div>
                      <div>
                        <p className="font-bold">Siti Nurhaliza</p>
                        <p className="text-xs text-white/70 font-medium uppercase tracking-widest">
                          Alumni — Junior Web Developer
                        </p>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-20 bg-slate-50 dark:bg-slate-900/50">
          <div className="container mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
              <Badge variant="secondary" className="mx-auto w-fit px-4 py-1.5 text-[10px] font-black uppercase tracking-widest">
                Langkah Mudah
              </Badge>
              <h2 className="text-3xl md:text-4xl font-black tracking-tight text-slate-900 dark:text-white">
                Bagaimana Cara Memulai?
              </h2>
            </div>

            <div className="grid md:grid-cols-4 gap-8">
              {[
                { step: "01", title: "Registrasi", desc: "Buat akun alumni dengan data diri dan riwayat sekolah yang valid.", icon: Users },
                { step: "02", title: "Lengkapi Profil", desc: "Unggah CV, portofolio, dan sertifikat kompetensi terbaikmu.", icon: FileText },
                { step: "03", title: "Cari Lowongan", desc: "Temukan pekerjaan yang sesuai dengan bidang keahlianmu.", icon: Search },
                { step: "04", title: "Apply & Kerja", desc: "Kirim lamaran dan pantau statusmu hingga penempatan kerja.", icon: UserCheck },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="group text-center"
                >
                  <div className="relative mb-6 inline-block">
                    <div className="w-20 h-20 bg-white dark:bg-slate-800 rounded-2xl flex items-center justify-center text-primary shadow-sm border border-slate-100 dark:border-slate-700 group-hover:bg-primary group-hover:text-white transition-all duration-300 mx-auto">
                      <item.icon className="w-8 h-8" />
                    </div>
                    <div className="absolute -top-3 -right-3 w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-primary font-black text-sm">
                      {item.step}
                    </div>
                  </div>
                  <h4 className="text-xl font-bold mb-2 text-slate-900 dark:text-white">{item.title}</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Recent Jobs Preview */}
        <section className="py-20">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
              <div className="space-y-4">
                <Badge variant="secondary" className="w-fit px-4 py-1.5 text-[10px] font-black uppercase tracking-widest">
                  Peluang Terbaru
                </Badge>
                <h2 className="text-3xl md:text-4xl font-black tracking-tight text-slate-900 dark:text-white">
                  Lowongan Kerja Terkini
                </h2>
              </div>
              <Button variant="ghost" asChild className="font-bold text-primary gap-2">
                <Link href="/lowongan">
                  Lihat Semua <ChevronRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {loading ? (
                Array.from({ length: 3 }).map((_, i) => (
                  <Card key={i} className="rounded-2xl border-none shadow-sm overflow-hidden animate-pulse">
                    <CardHeader className="pb-4">
                      <div className="flex justify-between items-start">
                        <Skeleton className="w-12 h-12 rounded-xl" />
                        <Skeleton className="h-5 w-16 rounded-full" />
                      </div>
                      <Skeleton className="h-6 w-3/4 mt-4" />
                      <Skeleton className="h-4 w-1/2" />
                    </CardHeader>
                    <CardContent>
                      <Skeleton className="h-4 w-32" />
                    </CardContent>
                    <CardFooter className="pt-0">
                      <Skeleton className="h-10 w-full rounded-xl" />
                    </CardFooter>
                  </Card>
                ))
              ) : recentJobs.length > 0 ? (
                recentJobs.map((job, i) => (
                  <motion.div
                    key={job.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                  >
                    <Card className="group rounded-2xl border-none shadow-sm hover:shadow-xl transition-all overflow-hidden h-full">
                      <CardHeader className="pb-4">
                        <div className="flex justify-between items-start">
                          <div className="w-12 h-12 bg-slate-50 dark:bg-slate-800 rounded-xl flex items-center justify-center font-black text-primary text-lg">
                            {job.perusahaan?.nama?.substring(0, 2).toUpperCase() || '??'}
                          </div>
                          <Badge variant="outline" className="text-[10px] font-black uppercase tracking-widest">
                            {job.jenis}
                          </Badge>
                        </div>
                        <CardTitle className="text-xl font-bold mt-4 group-hover:text-primary transition-colors line-clamp-1">
                          {job.judul}
                        </CardTitle>
                        <CardDescription className="flex items-center gap-1 text-xs font-medium">
                          <Building2 className="w-3.5 h-3.5" />
                          {job.perusahaan?.nama}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="pb-6">
                        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                          <MapPin className="w-3.5 h-3.5" />
                          {job.lokasi}
                        </div>
                      </CardContent>
                      <CardFooter className="pt-0">
                        <Button asChild variant="ghost" className="w-full rounded-xl font-bold text-xs">
                          <Link href={`/lowongan/${job.id}`}>Lihat Detail</Link>
                        </Button>
                      </CardFooter>
                    </Card>
                  </motion.div>
                ))
              ) : (
                <div className="col-span-full py-12 text-center text-slate-500">
                  Belum ada lowongan tersedia.
                </div>
              )}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-slate-50 dark:bg-slate-900/50">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              <div className="space-y-8 sticky top-24">
                <div className="space-y-4">
                  <Badge variant="secondary" className="w-fit px-4 py-1.5 text-[10px] font-black uppercase tracking-widest">
                    Tanya Jawab
                  </Badge>
                  <h2 className="text-3xl md:text-4xl font-black tracking-tight text-slate-900 dark:text-white">
                    Sering Ditanyakan
                  </h2>
                  <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
                    Punya pertanyaan seputar BKK SMK? Kami telah merangkum beberapa
                    jawaban untuk membantumu memahami layanan kami lebih baik.
                  </p>
                </div>

                <Card className="border-primary/20 bg-primary/5 rounded-2xl">
                  <CardContent className="flex gap-4 p-6">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary text-white">
                      <HelpCircle className="h-5 w-5" />
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-bold text-slate-900 dark:text-white">Butuh bantuan lebih?</h4>
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        Tim kami siap membantu menjawab pertanyaan teknis lainnya.
                      </p>
                      <Button variant="link" className="h-auto p-0 font-bold text-primary gap-1">
                        Hubungi Kami <ArrowRight className="h-3 w-3" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="max-w-3xl mx-auto"
              >
                <Accordion className="w-full">
                  {[
                    { q: "Apakah pendaftaran berbayar?", a: "Tidak, seluruh proses pendaftaran dan pencarian kerja di BKK SMK 100% gratis untuk alumni SMK." },
                    { q: "Bagaimana cara verifikasi perusahaan?", a: "Setiap perusahaan yang mendaftar melewati proses verifikasi dokumen resmi oleh tim admin BKK SMK." },
                    { q: "Apakah bisa melamar lebih dari satu?", a: "Tentu! Kamu bisa melamar ke banyak lowongan sesuai dengan kompetensi yang kamu miliki." },
                  ].map((item, i) => (
                    <AccordionItem key={i} value={`item-${i}`} className="border-b-slate-100 dark:border-b-slate-800">
                      <AccordionTrigger className="text-left font-bold text-slate-900 dark:text-white hover:text-primary transition-colors">
                        {item.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
                        {item.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Partners Section */}
        <section className="py-16 border-t border-b border-slate-100 dark:border-slate-800">
          <div className="container mx-auto px-6">
            <p className="text-center text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-12">
              Bekerja Sama Dengan Institusi Terkemuka
            </p>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60">
              {['PT. Astra International', 'PT. United Tractors', 'PT. Telkom Indonesia', 'PT. PLN (Persero)', 'PT. Pertamina'].map((partner, i) => (
                <motion.span
                  key={partner}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="text-xl font-black tracking-tighter text-slate-400 dark:text-slate-600 hover:text-primary transition-all duration-300 cursor-default"
                >
                  {partner}
                </motion.span>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-16 bg-white dark:bg-slate-900">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12">
            <div className="md:col-span-2 space-y-6">
              <div className="flex items-center gap-2">
                <div className="bg-primary p-2 rounded-xl">
                  <GraduationCap className="text-white w-5 h-5" />
                </div>
                <span className="text-xl font-black tracking-tight text-slate-900 dark:text-white uppercase">
                  BKK SMK
                </span>
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm leading-relaxed">
                Bursa Kerja Khusus (BKK) adalah mitra strategis alumni SMK dalam merancang
                masa depan karir yang gemilang melalui penyediaan informasi dan bimbingan terpercaya.
              </p>
            </div>

            <div className="space-y-4">
              <h5 className="text-[10px] font-black uppercase tracking-widest text-slate-900 dark:text-white">
                Menu Utama
              </h5>
              <ul className="space-y-2 text-sm text-slate-500 dark:text-slate-400 font-medium">
                <li><Link href="/" className="hover:text-primary transition-colors">Beranda</Link></li>
                <li><Link href="/lowongan" className="hover:text-primary transition-colors">Cari Lowongan</Link></li>
                <li><Link href="/perusahaan" className="hover:text-primary transition-colors">Mitra Industri</Link></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h5 className="text-[10px] font-black uppercase tracking-widest text-slate-900 dark:text-white">
                Informasi
              </h5>
              <ul className="space-y-2 text-sm text-slate-500 dark:text-slate-400 font-medium">
                <li className="hover:text-primary transition-colors cursor-pointer">Pusat Bantuan</li>
                <li className="hover:text-primary transition-colors cursor-pointer">Kebijakan Privasi</li>
                <li className="hover:text-primary transition-colors cursor-pointer">Syarat & Ketentuan</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-100 dark:border-slate-800 mt-12 pt-8 text-center">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              &copy; {new Date().getFullYear()} BKK SMK. Memberdayakan Lulusan SMK Indonesia.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}