import { Card, CardContent } from "@/components/ui/card";
import { Users, UserCheck, GraduationCap, TrendingUp } from "lucide-react";

interface StatsCardsProps {
  total: number;
  aktif: number;
  siswaAlumni: number;
  penyerapanKerja: number;
}

export function StatsCards({ total, aktif, siswaAlumni, penyerapanKerja }: StatsCardsProps) {
  const cards = [
    { label: "Total Pengguna", value: total, icon: Users, color: "blue" },
    { label: "Pengguna Aktif", value: aktif, icon: UserCheck, color: "emerald" },
    { label: "Siswa & Alumni", value: siswaAlumni, icon: GraduationCap, color: "purple" },
    { label: "Terserap Kerja", value: `${penyerapanKerja}%`, icon: TrendingUp, color: "amber" },
  ];

  const colors = {
    blue: "from-blue-500 to-blue-600",
    emerald: "from-emerald-500 to-emerald-600",
    purple: "from-purple-500 to-purple-600",
    amber: "from-amber-500 to-amber-600",
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      {cards.map((card) => (
        <Card key={card.label} className={`bg-gradient-to-r ${colors[card.color as keyof typeof colors]} text-white border-0 shadow-lg`}>
          <CardContent className="p-4 sm:p-5 md:p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-white/80 text-xs sm:text-sm font-medium">{card.label}</p>
                <p className="text-xl sm:text-2xl md:text-3xl font-bold mt-1 sm:mt-2">{card.value}</p>
              </div>
              <div className="h-9 w-9 sm:h-10 sm:w-10 md:h-12 md:w-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur">
                <card.icon className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6" />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}