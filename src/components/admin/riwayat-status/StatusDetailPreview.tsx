// components/admin/riwayat-status/StatusDetailPreview.tsx
import { Building, DollarSign, BookOpen, GraduationCap } from 'lucide-react';
import { StatusTerbaru } from '@/types/riwayat-status';

interface StatusDetailPreviewProps {
  status: StatusTerbaru | null;
}

const formatCurrency = (amount: number | null) => {
  if (!amount) return '-';
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export function StatusDetailPreview({ status }: StatusDetailPreviewProps) {
  if (!status) return <span className="text-xs text-muted-foreground">-</span>;
  
  if (status.status === 'BEKERJA' && status.detail && 'nama_perusahaan' in status.detail) {
    return (
      <div className="space-y-0.5">
        <div className="flex items-center gap-1 text-xs">
          <Building className="h-3 w-3 text-muted-foreground shrink-0" />
          <span className="truncate max-w-[120px]">{status.detail.nama_perusahaan || '-'}</span>
        </div>
        {status.detail.gaji_perkiraan && (
          <div className="flex items-center gap-1 text-xs text-emerald-600">
            <DollarSign className="h-3 w-3" />
            {formatCurrency(status.detail.gaji_perkiraan)}
          </div>
        )}
      </div>
    );
  }
  
  if (status.status === 'KULIAH' && status.detail && 'nama_universitas' in status.detail) {
    return (
      <div className="space-y-0.5">
        <div className="flex items-center gap-1 text-xs">
          <GraduationCap className="h-3 w-3 text-muted-foreground shrink-0" />
          <span className="text-xs font-medium truncate max-w-[120px]">{status.detail.nama_universitas || '-'}</span>
        </div>
        <p className="text-xs text-muted-foreground truncate">{status.detail.jurusan_kuliah || '-'}</p>
      </div>
    );
  }
  
  return <span className="text-xs text-muted-foreground">-</span>;
}