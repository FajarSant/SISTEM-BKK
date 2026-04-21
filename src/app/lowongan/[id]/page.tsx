import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { 
  MapPin, 
  Building2, 
  Calendar, 
  DollarSign, 
  ArrowLeft, 
  Clock, 
  Briefcase,
  ChevronRight,
  ShieldCheck,
  Share2,
  Bookmark
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import Navbar from "@/components/Navbar";
import { LowonganRepository } from "@/modules/lowongan/lowongan.repository";
import { ApplyButton } from "@/components/lowongan/ApplyButton";
import { CompanyLink } from "@/components/lowongan/CompanyLink";
import { JobActions } from "@/components/lowongan/JobActions";

interface Props {
  params: Promise<{ id: string }>;
}

async function getJobDetail(id: string) {
  const repo = new LowonganRepository();
  const job = await repo.getById(id);
  return job;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const job = await getJobDetail(id);
  
  return {
    title: job ? `${job.judul} - ${job.perusahaan?.nama}` : "Lowongan Tidak Ditemukan",
    description: job?.deskripsi?.substring(0, 160),
  };
}

export default async function LowonganDetailPage({ params }: Props) {
  const { id } = await params;
  const job = await getJobDetail(id);

  if (!job) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans">
      <Navbar />

      <main className="container mx-auto px-6 py-12 max-w-6xl">
        {/* Back Navigation */}
        <div className="mb-10 animate-in fade-in slide-in-from-left duration-500">
          <Link 
            href="/lowongan" 
            className="group inline-flex items-center text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground hover:text-primary transition-all"
          >
            <div className="bg-white dark:bg-slate-900 p-2 rounded-lg shadow-sm mr-4 group-hover:-translate-x-1 transition-transform">
              <ArrowLeft className="w-4 h-4" /> 
            </div>
            Kembali ke Eksplorasi
          </Link>
        </div>

        <div className="grid lg:grid-cols-3 gap-10 items-start">
          
          {/* Left Column: Job Details */}
          <div className="lg:col-span-2 space-y-8 animate-in fade-in slide-up duration-700">
            <Card className="rounded-[2.5rem] border-none shadow-sm bg-white dark:bg-slate-900 overflow-hidden">
              <CardContent className="p-8 md:p-12 space-y-10">
                
                {/* Header Info */}
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center gap-3">
                    <Badge className="bg-primary/5 text-primary border-none font-black uppercase tracking-widest text-[9px] py-1.5 px-4 rounded-full">
                      {job.jenis}
                    </Badge>
                    <div className="flex items-center gap-1.5 text-slate-400 font-black uppercase tracking-widest text-[9px]">
                      <Clock className="w-3.5 h-3.5 text-primary/60" /> 
                      Diposting {new Date(job.created_at).toLocaleDateString('id-ID')}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-slate-900 dark:text-white leading-tight">
                      {job.judul}
                    </h1>
                    <div className="flex flex-wrap items-center gap-8 text-slate-500 font-bold text-xs uppercase tracking-widest">
                      <div className="flex items-center gap-2">
                        <Building2 className="w-4 h-4 text-primary/60" />
                        {job.perusahaan?.nama}
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-primary/60" />
                        {job.lokasi}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Core Specs */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-8 bg-slate-50 dark:bg-slate-800/50 rounded-[2rem]">
                  <div className="space-y-2">
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Estimasi Gaji Bulanan</p>
                    <p className="text-2xl font-black text-primary tracking-tight">
                      {job.gaji_min ? (
                        job.gaji_max ? `Rp ${job.gaji_min.toLocaleString()} - ${job.gaji_max.toLocaleString()}` : `Rp ${job.gaji_min.toLocaleString()}`
                      ) : 'Kompetitif'}
                    </p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Batas Pendaftaran</p>
                    <p className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                      {new Date(job.tanggal_berakhir).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </p>
                  </div>
                </div>

                {/* Job Description */}
                <div className="space-y-6">
                  <h3 className="text-xl font-black tracking-tight flex items-center gap-3">
                    <div className="bg-primary/10 p-2 rounded-lg">
                      <Briefcase className="w-5 h-5 text-primary" />
                    </div>
                    Deskripsi Pekerjaan
                  </h3>
                  <div className="text-slate-600 dark:text-slate-400 leading-relaxed font-medium text-lg whitespace-pre-wrap">
                    {job.deskripsi}
                  </div>
                </div>

                {/* Trust Footer */}
                <div className="pt-10 border-t border-slate-100 dark:border-slate-800 flex items-center gap-4">
                  <div className="bg-emerald-50 dark:bg-emerald-500/10 p-3 rounded-2xl">
                    <ShieldCheck className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-black uppercase tracking-widest text-slate-900 dark:text-white">Peluang Terverifikasi</p>
                    <p className="text-[10px] font-medium text-slate-500">Lowongan ini telah diverifikasi oleh tim BKK SMK untuk menjamin keamanan alumni.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column: Actions & Company Card */}
          <div className="space-y-8 animate-in fade-in slide-in-from-right duration-700">
            {/* Quick Actions Card */}
            <Card className="rounded-[2.5rem] border-none shadow-xl bg-slate-950 text-white p-8 space-y-6">
              <div className="space-y-2">
                <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Siap Berkarir?</h4>
                <p className="text-xl font-black tracking-tight">Kirim Lamaran Kamu Sekarang</p>
              </div>
              
              <div className="space-y-4">
                <ApplyButton lowonganId={job.id} judulLowongan={job.judul} />
                <JobActions 
                  lowonganId={job.id} 
                  judul={job.judul} 
                  perusahaan={job.perusahaan?.nama || "Perusahaan"} 
                  lokasi={job.lokasi} 
                />
              </div>
              
              <p className="text-[9px] font-medium text-slate-500 leading-relaxed italic text-center">
                Gratis & Tanpa Pungutan Biaya. <br /> Proses rekrutmen diawasi langsung oleh sekolah.
              </p>
            </Card>

            {/* Company Profile Card */}
            <Card className="rounded-[2.5rem] border-none shadow-sm bg-white dark:bg-slate-900 p-8 space-y-6">
              <div className="flex items-center gap-5">
                <div className="w-16 h-16 bg-slate-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center font-black text-2xl text-primary shrink-0 border border-slate-100 dark:border-slate-700">
                  {job.perusahaan?.nama?.substring(0, 2).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <h4 className="font-black text-lg text-slate-900 dark:text-white leading-tight truncate">{job.perusahaan?.nama}</h4>
                  <CompanyLink companyId={job.perusahaan_id} companyName={job.perusahaan?.nama} />
                </div>
              </div>
              
              <Separator className="bg-slate-100 dark:bg-slate-800" />
              
              <div className="space-y-4">
                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium leading-relaxed line-clamp-4">
                  {job.perusahaan?.deskripsi || "Kami adalah mitra industri terpercaya yang berkomitmen memberikan peluang terbaik bagi talenta muda lulusan SMK."}
                </p>
              </div>
            </Card>

            {/* Safety Tip */}
            <div className="p-6 rounded-[2rem] bg-amber-50 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900/30">
               <div className="flex gap-4">
                  <div className="bg-amber-500/20 p-2 rounded-lg h-fit">
                    <ShieldCheck className="w-4 h-4 text-amber-600" />
                  </div>
                  <p className="text-[10px] font-bold text-amber-800 dark:text-amber-400 leading-relaxed uppercase tracking-wider">
                    Tips Keamanan: Jangan pernah mengirimkan uang untuk biaya transportasi atau administrasi apa pun.
                  </p>
               </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
