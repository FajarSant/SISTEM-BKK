// components/admin/riwayat-status/StatusDistribution.tsx
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Briefcase, GraduationCap, School, UserCircle } from 'lucide-react';
import { PenggunaStats } from '@/types/riwayat-status';

interface StatusDistributionProps {
  stats: PenggunaStats;
}

const statusItems = [
  { key: 'bekerja', label: 'Bekerja', icon: Briefcase, color: 'emerald' },
  { key: 'kuliah', label: 'Kuliah', icon: GraduationCap, color: 'purple' },
  { key: 'sekolah', label: 'Sekolah', icon: School, color: 'blue' },
  { key: 'menganggur', label: 'Menganggur', icon: UserCircle, color: 'rose' },
  { key: 'magang', label: 'Magang', icon: Briefcase, color: 'amber' },
];

export function StatusDistribution({ stats }: StatusDistributionProps) {
  const total = stats.total || 1;
  
  const percentages = {
    bekerja: (stats.bekerja / total) * 100,
    kuliah: (stats.kuliah / total) * 100,
    sekolah: (stats.sekolah / total) * 100,
    menganggur: (stats.menganggur / total) * 100,
    magang: (stats.magang / total) * 100,
  };
  
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Distribusi Status</CardTitle>
        <CardDescription>Persentase status pengguna saat ini</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {statusItems.map((item) => (
          <div key={item.key}>
            <div className="flex justify-between text-sm mb-1.5">
              <span className="flex items-center gap-2">
                <item.icon className={`h-4 w-4 text-${item.color}-600`} />
                {item.label}
              </span>
              <span className="font-medium">{Math.round(percentages[item.key as keyof typeof percentages])}%</span>
            </div>
            <Progress 
              value={percentages[item.key as keyof typeof percentages]} 
              className={`h-2 bg-${item.color}-100`}
            />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}