"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { Footer } from "@/components/home/Footer";
import { LowonganList } from "@/components/lowongan/LowonganList";
import { Sparkles, ArrowRight, Loader2 } from "lucide-react";

export default function LowonganPage() {
  const [initialJobs, setInitialJobs] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);
        const response = await fetch('/api/lowongan?limit=10&page=1');
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const json = await response.json();
        
        if (json.success) {
          setInitialJobs(json.data || []);
          setTotal(json.pagination?.total || 0);
        } else {
          console.error('API error:', json.message);
        }
      } catch (error) {
        console.error('Failed to fetch jobs:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50">
        <Navbar />
        <div className="container mx-auto px-4 py-32 text-center">
          <Loader2 className="w-12 h-12 text-blue-600 animate-spin mx-auto mb-4" />
          <p className="text-slate-500">Memuat lowongan pekerjaan...</p>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
        
        <div className="relative container mx-auto px-4 py-20 md:py-28">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <Sparkles className="w-4 h-4 text-yellow-300" />
              <span className="text-sm font-medium text-white">Update Lowongan Setiap Hari</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Temukan Karir Impianmu
              <span className="block text-blue-200 mt-2">Bersama BKK SMK</span>
            </h1>
            
            <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto mb-8">
              Ribuan lowongan dari perusahaan terpercaya siap membantu Anda memulai karir profesional setelah lulus SMK.
            </p>
            
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                href="#lowongan"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-blue-600 rounded-xl font-semibold hover:shadow-lg transition-all hover:scale-105"
              >
                Lihat Lowongan
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/perusahaan"
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-700 text-white rounded-xl font-semibold hover:bg-blue-800 transition-all"
              >
                Lihat Perusahaan
              </Link>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 32L48 42.7C96 53.3 192 74.7 288 80C384 85.3 480 74.7 576 64C672 53.3 768 42.7 864 48C960 53.3 1056 74.7 1152 80C1248 85.3 1344 74.7 1392 69.3L1440 64V120H1392C1344 120 1248 120 1152 120C1056 120 960 120 864 120C768 120 672 120 576 120C480 120 384 120 288 120C192 120 96 120 48 120H0V32Z" fill="#F8FAFC"/>
          </svg>
        </div>
      </section>
      
      {/* Main Content */}
      <div className="container mx-auto px-4 py-12 md:py-16" id="lowongan">
        <LowonganList initialJobs={initialJobs} totalJobs={total} />
      </div>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-16 mt-8">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Siap Memulai Karirmu?
          </h2>
          <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
            Jangan lewatkan kesempatan emas untuk bergabung dengan perusahaan-perusahaan terbaik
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