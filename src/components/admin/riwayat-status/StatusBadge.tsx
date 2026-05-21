// components/admin/riwayat-status/StatusBadge.tsx
import { Badge } from '@/components/ui/badge';
import { Briefcase, GraduationCap, School, UserCircle, Clock } from 'lucide-react';

interface StatusBadgeProps {
  status: string;
  className?: string;
  size?: 'sm' | 'default';
}

const statusConfig: Record<string, { label: string; bgLight: string; icon: any }> = {
  SEKOLAH: { label: 'Sekolah', bgLight: 'bg-blue-50 text-blue-700', icon: School },
  KULIAH: { label: 'Kuliah', bgLight: 'bg-purple-50 text-purple-700', icon: GraduationCap },
  BEKERJA: { label: 'Bekerja', bgLight: 'bg-emerald-50 text-emerald-700', icon: Briefcase },
  MENGANGGUR: { label: 'Menganggur', bgLight: 'bg-rose-50 text-rose-700', icon: UserCircle },
  MAGANG: { label: 'Magang', bgLight: 'bg-amber-50 text-amber-700', icon: Briefcase },
};

export function StatusBadge({ status, className, size = 'default' }: StatusBadgeProps) {
  const config = statusConfig[status];
  if (!config) return <Badge variant="outline">{status}</Badge>;
  
  const Icon = config.icon;
  
  return (
    <Badge className={`${config.bgLight} border-0 gap-1 ${size === 'sm' ? 'text-xs px-2 py-0' : ''} ${className || ''}`}>
      <Icon className={`${size === 'sm' ? 'w-3 h-3' : 'w-3.5 h-3.5'}`} />
      {config.label}
    </Badge>
  );
}