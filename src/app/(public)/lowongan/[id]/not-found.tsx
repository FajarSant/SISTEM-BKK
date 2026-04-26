// src/app/lowongan/[id]/not-found.tsx
import Link from "next/link";
import { Briefcase, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import { Footer } from "@/components/home/Footer";

export default function LowonganNotFound() {
  return (
    <div className="min-h-screen bg-linear-to-b from-slate-50 via-white to-slate-50">
      <Navbar />
      
      <main className="container mx-auto px-6 py-24 text-center">
        <div className="max-w-md mx-auto">
          <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Briefcase className="w-12 h-12 text-slate-400" />
          </div>
          
          <h1 className="text-3xl font-black text-slate-900 mb-3">Lowongan Tidak Ditemukan</h1>
          <p className="text-slate-500 mb-8">
            Maaf, lowongan yang Anda cari tidak tersedia atau telah dihapus.
          </p>
          
          <Button asChild>
            <Link href="/lowongan" className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              Kembali ke Daftar Lowongan
            </Link>
          </Button>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}