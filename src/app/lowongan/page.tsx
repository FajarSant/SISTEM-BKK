'use client';

import { useState, useEffect } from "react";
import {
  Search,
  MapPin,
  Filter,
  Building2,
  Sparkles,
  ArrowRight,
  Clock,
  Briefcase,
  ChevronRight
} from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import Navbar from "@/components/Navbar";

export default function LowonganPage() {
  const [lowongan, setLowongan] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filterJenis, setFilterJenis] = useState<string[]>([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/lowongan');
      const json = await res.json();
      if (json.success) {
        setLowongan(json.data || []);
      }
    } catch (error) {
      console.error("Failed to fetch lowongan:", error);
    } finally {
      setLoading(false);
    }
  };

  const toggleJenis = (type: string) => {
    setFilterJenis(prev =>
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    );
  };

  const filteredData = lowongan.filter((item) =>
    (item.judul.toLowerCase().includes(search.toLowerCase()) ||
      item.perusahaan?.nama?.toLowerCase().includes(search.toLowerCase())) &&
    (filterJenis.length === 0 || filterJenis.includes(item.jenis))
  );

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-slate-950 font-sans">
      <Navbar />

      {/* Hero Header */}
      <section className="bg-white dark:bg-slate-900 border-b relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 blur-3xl"></div>
        <div className="container mx-auto px-6 py-16 relative z-10">
          <Badge variant="outline" className="mb-4 py-1 px-4 border-primary/20 text-primary bg-primary/5 font-black uppercase tracking-widest text-[10px] rounded-full">
            <Sparkles className="w-3 h-3 mr-2" />
            Eksplorasi Karir SMK
          </Badge>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-4 text-slate-900 dark:text-white">
            Temukan Peluang <span className="text-primary italic">Terbaikmu</span>
          </h1>
          <p className="text-slate-500 max-w-xl font-medium">
            Mulai karir profesionalmu bersama ratusan mitra industri terpercaya yang siap menyerap talenta terbaik lulusan SMK.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-4 gap-10">

          {/* Filters Sidebar */}
          <aside className="lg:col-span-1 space-y-6">
            <Card className="rounded-[2rem] border-none shadow-sm overflow-hidden bg-white dark:bg-slate-900 sticky top-24">
              <CardHeader className="pb-4 border-b border-slate-50 dark:border-slate-800">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                    <Filter className="w-4 h-4" /> Filter Pencarian
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-8 space-y-8">
                <div className="space-y-4">
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-900 dark:text-slate-100">Tipe Pekerjaan</h4>
                  <div className="space-y-3">
                    {['FULLTIME', 'PARTTIME', 'INTERNSHIP', 'CONTRACT'].map((type) => (
                      <div key={type} className="flex items-center group cursor-pointer" onClick={() => toggleJenis(type)}>
                        <Checkbox
                          id={type}
                          checked={filterJenis.includes(type)}
                          className="w-4 h-4 rounded-lg border-slate-200"
                        />
                        <label className="ml-3 text-sm font-bold text-slate-500 group-hover:text-primary transition-colors cursor-pointer uppercase tracking-tight">
                          {type}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4 pt-4">
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-900 dark:text-slate-100">Wilayah</h4>
                  <Select>
                    <SelectTrigger className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl font-bold text-xs h-14 shadow-inner px-4">
                      <SelectValue placeholder="Pilih Lokasi" />
                    </SelectTrigger>
                    <SelectContent className="rounded-2xl border-slate-100 shadow-2xl">
                      <SelectItem value="nasional">Seluruh Indonesia</SelectItem>
                      <SelectItem value="jakarta">Jakarta Raya</SelectItem>
                      <SelectItem value="jabar">Jawa Barat</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </aside>

          {/* Main Content Area */}
          <main className="lg:col-span-3 space-y-8">
            {/* Search Bar */}
            <div className="relative group">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors w-5 h-5 z-10" />
              <Input
                placeholder="Cari posisi atau perusahaan..."
                className="h-16 pl-16 pr-6 rounded-[1.5rem] border-none bg-white dark:bg-slate-900 shadow-sm focus-visible:ring-primary/20 text-lg font-medium"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            {/* List Results */}
            <div className="grid gap-6">
              {loading ? (
                // REFINED SKELETON LOADING
                Array.from({ length: 4 }).map((_, i) => (
                  <Card key={i} className="border-none rounded-[2.5rem] p-8 shadow-sm bg-white dark:bg-slate-900 overflow-hidden">
                    <div className="flex flex-col md:flex-row gap-8 items-start md:items-center">
                      {/* Logo Skeleton */}
                      <Skeleton className="w-20 h-20 rounded-2xl shrink-0" />

                      {/* Content Skeleton */}
                      <div className="flex-1 space-y-4 w-full min-w-0">
                        <div className="flex items-center gap-3">
                          <Skeleton className="h-5 w-20 rounde                      d-full" />
                          <Skeleton className="h-4 w-24 rounded-full" />
                        </div>
                        <Skeleton className="h-8 w-3/4 rounded-xl" />
                        <div className="flex flex-wrap gap-6">
                          <Skeleton className="h-4 w-32 rounded-lg" />
                          <Skeleton className="h-4 w-28 rounded-lg" />
                          <Skeleton className="h-4 w-40 rounded-lg" />
                        </div>
                      </div>

                      {/* Action Button Skeleton */}
                      <div className="hidden md:block">
                        <Skeleton className="w-24 h-10 rounded-xl" />
                      </div>
                    </div>
                  </Card>
                ))
              ) : filteredData.length > 0 ? (
                filteredData.map((job) => (
                  <Link key={job.id} href={`/lowongan/${job.id}`}>
                    <Card className="group border-none rounded-[2.5rem] p-8 shadow-sm hover:shadow-2xl hover:shadow-primary/5 bg-white dark:bg-slate-900 transition-all duration-500 relative overflow-hidden border border-transparent hover:border-primary/10">
                      <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full blur-2xl -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-700"></div>

                      <div className="flex flex-col md:flex-row gap-8 items-start relative z-10">
                        {/* Company Avatar */}
                        <div className="w-20 h-20 bg-slate-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center font-black text-2xl text-primary shrink-0 group-hover:scale-110 transition-transform duration-500 shadow-inner border border-slate-100 dark:border-slate-700">
                          {job.perusahaan?.nama?.substring(0, 2).toUpperCase()}
                        </div>

                        <div className="flex-1 min-w-0 space-y-4">
                          <div className="flex items-center gap-3">
                            <Badge className="bg-primary/5 text-primary border-none font-black uppercase tracking-widest text-[9px] py-1.5 px-4 rounded-full">
                              {job.jenis}
                            </Badge>
                            <span className="text-slate-400 text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5">
                              <Clock className="w-3.5 h-3.5 text-primary/60" /> {new Date(job.created_at).toLocaleDateString('id-ID')}
                            </span>
                          </div>

                          <h3 className="text-2xl font-black text-slate-900 dark:text-white truncate group-hover:text-primary transition-colors duration-300 tracking-tight">
                            {job.judul}
                          </h3>

                          <div className="flex flex-wrap items-center gap-x-8 gap-y-2 text-slate-500 font-bold text-xs uppercase tracking-widest">
                            <div className="flex items-center gap-2">
                              <Building2 className="w-4 h-4 text-primary/60" />
                              {job.perusahaan?.nama}
                            </div>
                            <div className="flex items-center gap-2">
                              <MapPin className="w-4 h-4 text-primary/60" />
                              {job.lokasi}
                            </div>
                            {job.gaji_min && (
                              <div className="flex items-center gap-2 text-emerald-600">
                                <Briefcase className="w-4 h-4" />
                                Rp {job.gaji_min.toLocaleString()}
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-2 text-primary font-black uppercase tracking-widest text-[10px] self-center group-hover:translate-x-2 transition-transform hidden md:flex">
                          Detail <ChevronRight className="w-5 h-5" />
                        </div>
                      </div>
                    </Card>
                  </Link>
                ))
              ) : (
                <Card className="border-2 border-dashed border-slate-100 dark:border-slate-800 rounded-[3rem] p-24 text-center bg-transparent">
                  <div className="bg-white dark:bg-slate-900 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8 shadow-sm">
                    <Search className="w-10 h-10 text-slate-200" />
                  </div>
                  <h4 className="text-2xl font-black mb-2 text-slate-900 dark:text-white tracking-tight">Hasil Tidak Ditemukan</h4>
                  <p className="text-slate-500 font-medium">Coba gunakan kata kunci pencarian yang berbeda.</p>
                </Card>
              )}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}