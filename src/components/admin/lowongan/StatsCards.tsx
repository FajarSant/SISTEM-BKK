"use client";

import { Card, CardContent } from "@/components/ui/card";
import {
  Briefcase,
  CheckCircle,
  XCircle,
  DollarSign,
  Users,
  Clock,
  TrendingUp,
  Calendar,
} from "lucide-react";
import { LowonganStats } from "@/types/lowongan";

interface StatsCardsProps {
  stats: LowonganStats;
}

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(value);
};

export function StatsCards({ stats }: StatsCardsProps) {
  const mainCards = [
    {
      label: "Total Lowongan",
      value: stats.total,
      icon: Briefcase,
      color: "blue",
    },
    {
      label: "Lowongan Aktif",
      value: stats.aktif,
      icon: CheckCircle,
      color: "green",
    },
    {
      label: "Gaji Rata-rata",
      value: formatCurrency(stats.rataRataGaji),
      icon: DollarSign,
      color: "orange",
    },
  ];

  const tipeCards = [
    {
      label: "Full Time",
      value: stats.fulltime,
      icon: Briefcase,
      color: "blue",
    },
    { label: "Part Time", value: stats.parttime, icon: Clock, color: "green" },
    { label: "Magang", value: stats.magang, icon: TrendingUp, color: "yellow" },
    {
      label: "Freelance",
      value: stats.freelance,
      icon: Users,
      color: "purple",
    },
    { label: "Kontrak", value: stats.kontrak, icon: Calendar, color: "orange" },
  ];

  const colors: Record<string, string> = {
    blue: "from-blue-500 to-blue-600",
    green: "from-green-500 to-green-600",
    purple: "from-purple-500 to-purple-600",
    orange: "from-orange-500 to-orange-600",
    yellow: "from-yellow-500 to-yellow-600",
  };

  const bgColors: Record<string, string> = {
    blue: "bg-blue-50 border-blue-200",
    green: "bg-green-50 border-green-200",
    purple: "bg-purple-50 border-purple-200",
    orange: "bg-orange-50 border-orange-200",
    yellow: "bg-yellow-50 border-yellow-200",
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {mainCards.map((card) => (
          <Card
            key={card.label}
            className={`bg-gradient-to-r ${colors[card.color]} text-white border-0 shadow-lg`}
          >
            <CardContent className="p-6">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-white/80 text-sm font-medium">
                    {card.label}
                  </p>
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

      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {tipeCards.map((card) => (
          <div
            key={card.label}
            className={`${bgColors[card.color]} rounded-lg p-4 text-center border shadow-sm`}
          >
            <card.icon
              className={`h-8 w-8 mx-auto mb-2 text-${card.color}-600`}
            />
            <p className="text-2xl font-bold text-gray-900">{card.value}</p>
            <p className="text-sm text-gray-600">{card.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
