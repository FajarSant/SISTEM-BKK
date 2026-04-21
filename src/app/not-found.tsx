import Link from "next/link";
import { 
  ArrowLeft, 
  Home, 
  Search, 
  FileQuestion,
  Sparkles
} from "lucide-react";

import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#fcfcfd] dark:bg-[#020617] flex flex-col font-sans">
      <Navbar />
      
      <main className="flex-1 flex items-center justify-center p-6 relative overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute top-1/4 right-1/4 w-[300px] h-[300px] bg-blue-400/5 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="max-w-2xl w-full text-center relative z-10">
          {/* Icon Area */}
          <div className="mb-10 relative inline-block">
            <div className="w-32 h-32 bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-2xl shadow-slate-200/50 flex items-center justify-center mx-auto border border-slate-100 dark:border-slate-800 group hover:rotate-12 transition-transform duration-500">
              <FileQuestion className="w-14 h-14 text-primary group-hover:scale-110 transition-transform" />
            </div>
            <div className="absolute -top-4 -right-4 w-10 h-10 bg-primary/10 rounded-2xl flex items-center justify-center animate-bounce">
              <Sparkles className="w-5 h-5 text-primary" />
            </div>
          </div>

          {/* Text Content */}
          <div className="space-y-6">
            <h1 className="text-[120px] font-black leading-none tracking-tighter text-slate-200 dark:text-slate-800 select-none">
              404
            </h1>
            <div className="space-y-3 -mt-16">
              <h2 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">
                Halaman Tidak Ditemukan
              </h2>
              <p className="text-slate-500 dark:text-slate-400 text-lg font-medium max-w-md mx-auto leading-relaxed">
                Maaf, sepertinya halaman yang kamu cari telah dipindahkan atau memang tidak pernah ada.
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              asChild
              className="h-16 px-10 rounded-2xl bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-widest text-xs shadow-xl shadow-primary/20 group w-full sm:w-auto"
            >
              <Link href="/">
                <Home className="w-4 h-4 mr-2" /> Kembali ke Beranda
              </Link>
            </Button>
            
            <Button 
              asChild
              variant="outline"
              className="h-16 px-10 rounded-2xl border-2 border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 font-black uppercase tracking-widest text-[10px] hover:bg-slate-50 transition-all w-full sm:w-auto"
            >
              <Link href="/lowongan">
                <Search className="w-4 h-4 mr-2" /> Cari Lowongan <ArrowLeft className="ml-2 w-4 h-4 rotate-180" />
              </Link>
            </Button>
          </div>

          {/* Footer Link */}
          <div className="mt-16 pt-16 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-center gap-8 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
            <Link href="/perusahaan" className="hover:text-primary transition-colors">Daftar Mitra</Link>
            <span className="hidden sm:block w-1.5 h-1.5 bg-slate-200 rounded-full"></span>
            <Link href="/pusat-bantuan" className="hover:text-primary transition-colors">Pusat Bantuan</Link>
            <span className="hidden sm:block w-1.5 h-1.5 bg-slate-200 rounded-full"></span>
            <Link href="/kontak" className="hover:text-primary transition-colors">Laporkan Masalah</Link>
          </div>
        </div>
      </main>
    </div>
  );
}
