import Link from "next/link";
import { GraduationCap } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-100">
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          <div className="md:col-span-2 space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-primary p-2.5 rounded-xl">
                <GraduationCap className="text-white w-5 h-5" />
              </div>
              <span className="text-xl font-black tracking-tight text-slate-900">BKK SMK</span>
            </div>
            <p className="text-sm text-slate-500 max-w-sm leading-relaxed">
              Bursa Kerja Khusus (BKK) adalah mitra strategis alumni SMK dalam merancang
              masa depan karir yang gemilang melalui penyediaan informasi dan bimbingan terpercaya.
            </p>
            <div className="flex gap-4">
              <Badge variant="outline" className="cursor-pointer hover:bg-primary/10 transition-colors">Facebook</Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-primary/10 transition-colors">Instagram</Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-primary/10 transition-colors">LinkedIn</Badge>
            </div>
          </div>

          <div className="space-y-4">
            <h5 className="text-[11px] font-black uppercase tracking-widest text-slate-900">Menu Utama</h5>
            <ul className="space-y-2 text-sm text-slate-500 font-medium">
              <li><Link href="/" className="hover:text-primary transition-colors">Beranda</Link></li>
              <li><Link href="/lowongan" className="hover:text-primary transition-colors">Cari Lowongan</Link></li>
              <li><Link href="/perusahaan" className="hover:text-primary transition-colors">Perusahaan Mitra</Link></li>
              <li><Link href="/tracer-study" className="hover:text-primary transition-colors">Tracer Study</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h5 className="text-[11px] font-black uppercase tracking-widest text-slate-900">Dukungan</h5>
            <ul className="space-y-2 text-sm text-slate-500 font-medium">
              <li className="hover:text-primary transition-colors cursor-pointer">Pusat Bantuan</li>
              <li className="hover:text-primary transition-colors cursor-pointer">Kebijakan Privasi</li>
              <li className="hover:text-primary transition-colors cursor-pointer">Syarat & Ketentuan</li>
              <li className="hover:text-primary transition-colors cursor-pointer">Hubungi Kami</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-100 mt-12 pt-8 text-center">
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
            &copy; {new Date().getFullYear()} BKK SMK. All rights reserved. Memberdayakan Lulusan SMK Indonesia.
          </p>
        </div>
      </div>
    </footer>
  );
}