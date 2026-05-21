// components/admin/riwayat-status/StatsCards.tsx
import { Card, CardContent } from '@/components/ui/card';
import { Users, CheckCircle, Briefcase, TrendingUp } from 'lucide-react';
import { PenggunaStats } from '@/types/riwayat-status';

interface StatsCardsProps {
  stats: PenggunaStats;
}

export function StatsCards({ stats }: StatsCardsProps) {
  const penyerapanKerja = stats.total > 0 ? Math.round((stats.bekerja / stats.total) * 100) : 0;
  
  const cards = [
    { label: 'Total Pengguna', value: stats.total, icon: Users, color: 'blue' },
    { label: 'Pengguna Aktif', value: stats.aktif, icon: CheckCircle, color: 'emerald' },
    { label: 'Bekerja & Kuliah', value: stats.bekerja + stats.kuliah, icon: Briefcase, color: 'purple' },
    { label: 'Tingkat Penyerapan', value: `${penyerapanKerja}%`, icon: TrendingUp, color: 'orange' },
  ];
  
  const colors: Record<string, string> = {
    blue: 'from-blue-500 to-blue-600',
    emerald: 'from-emerald-500 to-emerald-600',
    purple: 'from-purple-500 to-purple-600',
    orange: 'from-orange-500 to-orange-600',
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