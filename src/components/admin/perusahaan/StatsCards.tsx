"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Building2, Briefcase, CheckCircle, TrendingUp } from "lucide-react";
import { PerusahaanStats } from "@/types/perusahaan";

interface StatsCardsProps {
  stats: PerusahaanStats;
}

export function StatsCards({ stats }: StatsCardsProps) {
  const cards = [
    { label: "Total Perusahaan", value: stats.total, icon: Building2, color: "blue" },
    { label: "Total Lowongan", value: stats.totalLowongan, icon: Briefcase, color: "green" },
    { label: "Lowongan Aktif", value: stats.totalLowonganAktif, icon: CheckCircle, color: "emerald" },
    { label: "Rata-rata Lowongan", value: stats.rataRataLowongan, icon: TrendingUp, color: "purple" },
  ];

  const colors: Record<string, string> = {
    blue: "from-blue-500 to-blue-600",
    green: "from-green-500 to-green-600",
    emerald: "from-emerald-500 to-emerald-600",
    purple: "from-purple-500 to-purple-600",
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => (
        <Card key={card.label} className={`bg-gradient-to-r ${colors[card.color]} text-white border-0 shadow-lg`}>
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-white/80 text-sm font-medium">{card.label}</p>
                <p className="text-2xl font-bold mt-2">{card.value}</p>
              </div>
              <div className="h-10 w-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur">
                <card.icon className="h-5 w-5" />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}