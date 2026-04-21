import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { 
  MapPin, 
  Building2, 
  Globe, 
  ArrowLeft, 
  Briefcase, 
  Mail, 
  Phone,
  ChevronRight,
  Sparkles,
  ShieldCheck,
  Calendar
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import Navbar from "@/components/Navbar";
import { PerusahaanRepository } from "@/modules/perusahaan/perusahaan.repository";

interface Props {
  params: Promise<{ id: string }>;
}

async function getCompanyDetail(id: string) {
  const repo = new PerusahaanRepository();
  const company = await repo.getById(id);
  return company;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const company = await getCompanyDetail(id);
  
  return {
    title: company ? `Profil ${company.nama}` : "Perusahaan Tidak Ditemukan",
    description: company?.deskripsi?.substring(0, 160),
  };
}

export default async function PerusahaanDetailPage({ params }: Props) {
  const { id } = await params;
  const company = await getCompanyDetail(id);

  if (!company) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans">
      <Navbar />

      {/* Modern Profile Header */}
      <section className="bg-white dark:bg-slate-900 border-b relative overflow-hidden py-16">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 blur-3xl"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="mb-10">
            <Link 
              href="/perusahaan" 
              className="group inline-flex items-center text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground hover:text-primary transition-all"
            >
              <div className="bg-slate-50 dark:bg-slate-800 p-2 rounded-lg shadow-sm mr-4 group-hover:-translate-x-1 transition-transform">
                <ArrowLeft className="w-4 h-4" /> 
              </div>
              Kembali ke Daftar Mitra
            </Link>
          </div>

          <div className="flex flex-col md:flex-row gap-10 items-start md:items-center">
            <div className="w-28 h-28 bg-slate-50 dark:bg-slate-800 rounded-[2rem] flex items-center justify-center font-black text-4xl text-primary shrink-0 shadow-inner border border-slate-100 dark:border-slate-700">
              {company.nama.substring(0, 2).toUpperCase()}
            </div>
            <div className="space-y-4 flex-1">
              <div className="flex flex-wrap items-center gap-3">
                <Badge className="bg-emerald-500/10 text-emerald-600 border-none font-black uppercase tracking-widest text-[9px] py-1.5 px-4 rounded-full">
                  <ShieldCheck className="w-3 h-3 mr-2" />
                  Mitra Terverifikasi
                </Badge>
                <Badge className="bg-primary/5 text-primary border-none font-black uppercase tracking-widest text-[9px] py-1.5 px-4 rounded-full">
                  {company.lowongan?.length || 0} Lowongan Aktif
                </Badge>
              </div>
              <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-slate-900 dark:text-white leading-tight">
                {company.nama}
              </h1>
              <div className="flex items-center gap-2 text-slate-500 font-bold text-sm uppercase tracking-widest">
                <MapPin className="w-4 h-4 text-primary/60" />
                {company.alamat}
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="container mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-3 gap-10 items-start">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-10 animate-in fade-in slide-up duration-700">
            <Card className="rounded-[2.5rem] border-none shadow-sm bg-white dark:bg-slate-900 overflow-hidden">
              <CardContent className="p-10 space-y-8">
                <div className="space-y-6">
                  <h3 className="text-xl font-black tracking-tight flex items-center gap-3">
                    <div className="bg-primary/10 p-2 rounded-lg">
                      <Sparkles className="w-5 h-5 text-primary" />
                    </div>
                    Tentang Perusahaan
                  </h3>
                  <div className="text-slate-600 dark:text-slate-400 leading-relaxed font-medium text-lg whitespace-pre-wrap">
                    {company.deskripsi || "Kami adalah perusahaan mitra industri terpercaya yang memiliki komitmen kuat dalam menyerap talenta-talenta terbaik dari SMK di seluruh Indonesia."}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Job Board for this company */}
            <div className="space-y-6">
              <h3 className="text-2xl font-black tracking-tighter flex items-center gap-3">
                <Briefcase className="w-6 h-6 text-primary" /> 
                Peluang Karir Aktif
              </h3>
              <div className="grid gap-4">
                {company.lowongan && company.lowongan.length > 0 ? (
                  company.lowongan.map((job: any) => (
                    <Link key={job.id} href={`/lowongan/${job.id}`}>
                      <Card className="group rounded-[2rem] border-none p-6 bg-white dark:bg-slate-900 shadow-sm hover:shadow-xl hover:shadow-primary/5 transition-all duration-500">
                        <div className="flex justify-between items-center">
                          <div className="space-y-2">
                            <div className="flex items-center gap-3">
                              <Badge variant="outline" className="text-[8px] font-black uppercase tracking-widest border-primary/20 text-primary">
                                {job.jenis}
                              </Badge>
                              <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-1.5">
                                <Calendar className="w-3.5 h-3.5" />
                                Berakhir {new Date(job.tanggal_berakhir).toLocaleDateString('id-ID')}
                              </span>
                            </div>
                            <h4 className="font-black text-xl text-slate-900 dark:text-white group-hover:text-primary transition-colors tracking-tight">{job.judul}</h4>
                            <div className="flex gap-6 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                              <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-primary/60" /> {job.lokasi}</span>
                              {job.gaji_min && <span className="flex items-center gap-1.5 text-emerald-600"><Briefcase className="w-3.5 h-3.5" /> Rp {job.gaji_min.toLocaleString()}</span>}
                            </div>
                          </div>
                          <div className="bg-slate-50 dark:bg-slate-800 p-3 rounded-full group-hover:bg-primary group-hover:text-white transition-all duration-500">
                            <ChevronRight className="w-6 h-6" />
                          </div>
                        </div>
                      </Card>
                    </Link>
                  ))
                ) : (
                  <div className="bg-white dark:bg-slate-900 rounded-[2rem] p-12 text-center border-2 border-dashed border-slate-100 dark:border-slate-800">
                    <p className="text-slate-500 font-medium italic">Belum ada lowongan aktif yang tersedia saat ini.</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Contact & Stats */}
          <div className="space-y-8 animate-in fade-in slide-in-from-right duration-700">
            <Card className="rounded-[2.5rem] border-none shadow-sm bg-white dark:bg-slate-900 p-8 space-y-8">
              <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-primary">Hubungi Perusahaan</h3>
              <div className="space-y-6">
                {[
                  { label: "Website Resmi", value: company.website, icon: <Globe className="w-4 h-4" />, isLink: true },
                  { label: "Email Rekrutmen", value: company.email, icon: <Mail className="w-4 h-4" />, isLink: false },
                  { label: "Nomor Telepon", value: company.telepon, icon: <Phone className="w-4 h-4" />, isLink: false },
                ].map((item, i) => (
                  item.value && (
                    <div key={i} className="flex items-start gap-4 group">
                      <div className="bg-slate-50 dark:bg-slate-800 p-3 rounded-xl text-primary group-hover:bg-primary group-hover:text-white transition-all">
                        {item.icon}
                      </div>
                      <div className="min-w-0">
                        <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">{item.label}</p>
                        {item.isLink ? (
                          <a href={item.value} target="_blank" className="text-sm font-bold text-slate-900 dark:text-white hover:text-primary truncate block transition-colors">
                            {item.value.replace('https://', '').replace('http://', '')}
                          </a>
                        ) : (
                          <p className="text-sm font-bold text-slate-900 dark:text-white truncate">{item.value}</p>
                        )}
                      </div>
                    </div>
                  )
                ))}
              </div>
              
              <Separator className="bg-slate-100 dark:bg-slate-800" />
              
              <div className="p-6 rounded-[2rem] bg-primary text-white space-y-4">
                <div className="flex items-center gap-3">
                  <div className="bg-white/20 p-2 rounded-lg">
                    <TrendingUp className="w-4 h-4" />
                  </div>
                  <p className="text-[10px] font-black uppercase tracking-widest">Aktivitas Rekrutmen</p>
                </div>
                <p className="text-xs font-medium leading-relaxed">
                  Perusahaan ini sangat aktif mencari talenta SMK. Segera kirimkan lamaranmu sebelum batas waktu berakhir!
                </p>
              </div>
            </Card>
          </div>

        </div>
      </main>
    </div>
  );
}
