// src/components/lowongan/LowonganFilter.tsx
'use client';

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Filter, X } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface LowonganFilterProps {
  jobTypes: Array<{ value: string; label: string; color: string }>;
  totalJobs: number;
}

export function LowonganFilter({ jobTypes, totalJobs }: LowonganFilterProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [filterJenis, setFilterJenis] = useState<string[]>(() => {
    const tipe = searchParams.get("tipe");
    return tipe ? tipe.split(",") : [];
  });

  // Update URL when filters change
  const updateFilters = (jenis: string[]) => {
    const params = new URLSearchParams();
    
    if (jenis.length > 0) {
      params.set("tipe", jenis.join(","));
    }
    
    const newURL = `/lowongan${params.toString() ? `?${params.toString()}` : ""}`;
    router.push(newURL);
  };

  const toggleJenis = (type: string) => {
    const newJenis = filterJenis.includes(type)
      ? filterJenis.filter(t => t !== type)
      : [...filterJenis, type];
    setFilterJenis(newJenis);
    updateFilters(newJenis);
  };

  const clearFilters = () => {
    setFilterJenis([]);
    router.push("/lowongan");
  };

  const activeFiltersCount = filterJenis.length;

  return (
    <div className="sticky top-24 space-y-6">
      <Card className="rounded-2xl border-none shadow-sm bg-white overflow-hidden">
        <CardHeader className="p-5 border-b border-slate-100">
          <CardTitle className="text-sm font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
            <Filter className="w-4 h-4" /> Filter Pencarian
          </CardTitle>
        </CardHeader>
        <CardContent className="p-5 space-y-6">
          {/* Job Type Filter */}
          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase tracking-widest text-slate-900">
              Tipe Pekerjaan
            </h4>
            <div className="space-y-2.5">
              {jobTypes.map((type) => (
                <div
                  key={type.value}
                  className="flex items-center group cursor-pointer"
                  onClick={() => toggleJenis(type.value)}
                >
                  <Checkbox
                    id={type.value}
                    checked={filterJenis.includes(type.value)}
                    className="w-4 h-4 rounded-md border-slate-300"
                  />
                  <label className="ml-3 text-sm font-medium text-slate-600 group-hover:text-blue-600 transition-colors cursor-pointer">
                    {type.label}
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Active Filters */}
          {activeFiltersCount > 0 && (
            <div className="space-y-3">
              <div className="flex flex-wrap gap-2">
                {filterJenis.map(jenis => {
                  const type = jobTypes.find(t => t.value === jenis);
                  return (
                    <Badge key={jenis} variant="secondary" className="gap-1 text-xs">
                      {type?.label || jenis}
                      <button onClick={() => toggleJenis(jenis)} className="ml-1 hover:text-red-500">
                        ×
                      </button>
                    </Badge>
                  );
                })}
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={clearFilters}
                className="text-xs text-red-500 hover:text-red-600 h-auto px-2"
              >
                <X className="w-3 h-3 mr-1" />
                Reset semua
              </Button>
            </div>
          )}

          {/* Total Jobs Info */}
          <div className="pt-4 border-t border-slate-100">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-500">Total Lowongan</span>
              <span className="text-lg font-black text-blue-600">{totalJobs}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}