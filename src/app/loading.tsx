'use client';

import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Building2,
  MapPin,
  Briefcase,
  Users,
  Trophy,
} from 'lucide-react';
import {
  HeroSkeleton,
} from '@/components/ui/skeleton-loaders';
import { dummyLowongan, dummyStats } from '@/lib/dummy-data';

// Import dari motion-presets yang sudah diperbaiki
import {
  fadeInUpAnimation,
  viewportSettings,
  staggerContainerAnimation,
  staggerItemAnimation,
  shimmerAnimation,
} from '@/lib/motion-presets';

export default function Loading() {
  const stats = [
    { 
      label: 'Lowongan Aktif', 
      value: `${dummyStats.totalLowongan.toLocaleString('id-ID')}+`, 
      icon: Briefcase 
    },
    { 
      label: 'Perusahaan Mitra', 
      value: `${dummyStats.totalPekerja.toLocaleString('id-ID')}+`, 
      icon: Building2 
    },
    { 
      label: 'Alumni Terserap', 
      value: `${(dummyStats.totalAlumniTerserap / 1000).toFixed(0)}K+`, 
      icon: Users 
    },
    { 
      label: 'Tingkat Kepuasan', 
      value: `${dummyStats.tingkatKepuasan}%`, 
      icon: Trophy 
    },
  ];

  return (
    <div className="min-h-screen bg-linear-to-b from-slate-50 via-white to-slate-50">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section Skeleton */}
        <section className="relative min-h-150 lg:min-h-175 overflow-hidden bg-linear-to-b from-slate-100 to-slate-50">
          <div className="absolute inset-0 bg-grid-white/[0.02] bg-size-[60px_60px]" />

          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl z-0" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl z-0" />

          <div className="container mx-auto px-6 py-24 lg:py-32 relative z-10">
            <HeroSkeleton />
          </div>
        </section>

        {/* Stats Preview Section - dengan data aktual */}
        <section className="py-12 border-b border-slate-100 bg-white">
          <div className="container mx-auto px-6">
            <motion.div
              {...fadeInUpAnimation}
              className="text-center mb-12"
            >
              <motion.p
                animate={shimmerAnimation}
                className="text-xs font-bold text-slate-400 uppercase tracking-[0.3em]"
              >
                Statistik Platform
              </motion.p>
            </motion.div>

            <motion.div
              {...staggerContainerAnimation}
              className="grid grid-cols-2 md:grid-cols-4 gap-6"
            >
              {stats.map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={i}
                    {...staggerItemAnimation}
                    className="text-center p-6 rounded-2xl bg-linear-to-br from-slate-50 to-slate-100/50 border border-slate-200"
                  >
                    <div className="flex justify-center mb-4">
                      <motion.div
                        animate={shimmerAnimation}
                        className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center"
                      >
                        <Icon className="w-6 h-6 text-primary" />
                      </motion.div>
                    </div>
                    <motion.div
                      animate={shimmerAnimation}
                      className="text-2xl font-black text-slate-900 mb-1"
                    >
                      {stat.value}
                    </motion.div>
                    <motion.div
                      animate={shimmerAnimation}
                      className="text-xs font-medium text-slate-500 uppercase tracking-widest"
                    >
                      {stat.label}
                    </motion.div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* Recent Jobs Loading Skeleton */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-6">
            {/* Section Title */}
            <motion.div
              {...fadeInUpAnimation}
              className="mb-12 space-y-4"
            >
              <div className="h-8 w-40 bg-slate-200 rounded-lg" />
              <div className="h-10 w-96 bg-slate-200 rounded-lg" />
            </motion.div>

            {/* Job Cards Grid dengan data dummy */}
            <motion.div
              {...staggerContainerAnimation}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {dummyLowongan.map((job) => (
                <motion.div
                  key={job.id}
                  {...staggerItemAnimation}
                >
                  <Card className="rounded-2xl border border-slate-100 shadow-sm overflow-hidden h-full bg-white hover:shadow-lg transition-shadow">
                    <CardHeader className="pb-4 bg-linear-to-r from-slate-50 to-white">
                      <div className="flex justify-between items-start mb-4">
                        <motion.div
                          animate={shimmerAnimation}
                          className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center font-bold text-primary text-sm"
                        >
                          {job.perusahaan?.nama?.substring(0, 2).toUpperCase()}
                        </motion.div>
                        <Badge
                          variant="outline"
                          className="text-[10px] font-black uppercase tracking-widest"
                        >
                          {job.jenis}
                        </Badge>
                      </div>
                      <CardTitle className="text-lg font-bold text-slate-900 line-clamp-1">
                        {job.judul}
                      </CardTitle>
                      <motion.div
                        animate={shimmerAnimation}
                        className="flex items-center gap-2 text-xs font-medium text-slate-600 mt-2"
                      >
                        <Building2 className="w-3.5 h-3.5" />
                        {job.perusahaan?.nama}
                      </motion.div>
                    </CardHeader>
                    <CardContent className="pb-6">
                      <motion.div
                        animate={shimmerAnimation}
                        className="flex items-center gap-2 text-xs text-slate-500 font-medium"
                      >
                        <MapPin className="w-3.5 h-3.5" />
                        {job.lokasi}
                      </motion.div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>

            {/* Additional Info Skeleton */}
            <motion.div
              {...fadeInUpAnimation}
              className="mt-12 p-8 bg-linear-to-r from-primary/5 to-blue-50 rounded-2xl border border-primary/10"
            >
              <motion.div animate={shimmerAnimation} className="text-center space-y-3">
                <div className="h-6 w-64 bg-slate-200 rounded mx-auto" />
                <div className="h-4 w-96 bg-slate-200 rounded mx-auto" />
                <div className="h-4 w-80 bg-slate-200 rounded mx-auto" />
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* CTA Sections Skeleton */}
        <section className="py-20">
          <div className="container mx-auto px-6">
            <motion.div
              {...staggerContainerAnimation}
              className="grid md:grid-cols-2 gap-8"
            >
              {[
                { color: 'bg-primary text-white', bgOpacity: 'rgba(255,255,255,0.1)' },
                { color: 'bg-slate-900 text-white', bgOpacity: 'rgba(255,255,255,0.1)' },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  {...staggerItemAnimation}
                  className={`rounded-[2.5rem] ${item.color} p-10 relative overflow-hidden`}
                >
                  <div className="absolute top-0 right-0 w-64 h-64 rounded-full -mr-20 -mt-20 blur-3xl opacity-20" />
                  <div className="space-y-6 relative z-10">
                    <motion.div
                      animate={shimmerAnimation}
                      className="h-16 w-16 rounded-2xl"
                      style={{ background: item.bgOpacity }}
                    />
                    <div className="space-y-4">
                      <motion.div
                        animate={shimmerAnimation}
                        className="h-8 w-64 rounded"
                        style={{ background: item.bgOpacity }}
                      />
                      <motion.div
                        animate={shimmerAnimation}
                        className="h-6 w-80 rounded"
                        style={{ background: item.bgOpacity }}
                      />
                    </div>
                    <motion.div
                      animate={shimmerAnimation}
                      className="h-12 w-48 rounded-xl"
                      style={{ background: item.bgOpacity }}
                    />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  );
}