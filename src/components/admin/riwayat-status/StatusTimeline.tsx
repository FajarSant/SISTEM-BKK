// components/StatusTimeline.tsx
'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, Briefcase, GraduationCap, School, UserCircle } from 'lucide-react';

type StatusPekerjaan = 'SEKOLAH' | 'KULIAH' | 'BEKERJA' | 'MENGANGGUR' | 'MAGANG';

interface RiwayatStatus {
  id: string;
  status_baru: StatusPekerjaan;
  status_lama: StatusPekerjaan | null;
  tanggal_mulai: string;
  tanggal_selesai: string | null;
  nama_perusahaan?: string | null;
  posisi?: string | null;
  nama_universitas?: string | null;
  jurusan_kuliah?: string | null;
}

interface StatusTimelineProps {
  riwayatList: RiwayatStatus[];
}

const statusConfig = {
  SEKOLAH: { label: 'Sekolah', color: 'bg-blue-500', icon: School },
  KULIAH: { label: 'Kuliah', color: 'bg-purple-500', icon: GraduationCap },
  BEKERJA: { label: 'Bekerja', color: 'bg-green-500', icon: Briefcase },
  MENGANGGUR: { label: 'Menganggur', color: 'bg-red-500', icon: UserCircle },
  MAGANG: { label: 'Magang', color: 'bg-yellow-500', icon: Briefcase },
};

export function StatusTimeline({ riwayatList }: StatusTimelineProps) {
  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Timeline Perubahan Status</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-200"></div>
          
          {/* Timeline items */}
          <div className="space-y-6">
            {riwayatList.map((riwayat, index) => {
              const config = statusConfig[riwayat.status_baru];
              const Icon = config.icon;
              
              return (
                <div key={riwayat.id} className="relative flex gap-4">
                  {/* Timeline dot */}
                  <div className="relative z-10">
                    <div className={`w-8 h-8 rounded-full ${config.color} flex items-center justify-center ring-4 ring-white`}>
                      <Icon className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  
                  {/* Timeline content */}
                  <div className="flex-1 bg-white rounded-lg border p-4 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <Badge className={`${config.color} text-white`}>
                          {config.label}
                        </Badge>
                        {riwayat.status_lama && (
                          <Badge variant="outline" className="ml-2">
                            Dari: {statusConfig[riwayat.status_lama].label}
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-1 text-sm text-gray-500">
                        <Calendar className="w-3 h-3" />
                        {formatDate(riwayat.tanggal_mulai)}
                        {riwayat.tanggal_selesai && (
                          <> - {formatDate(riwayat.tanggal_selesai)}</>
                        )}
                      </div>
                    </div>
                    
                    {riwayat.status_baru === 'BEKERJA' && riwayat.nama_perusahaan && (
                      <div className="text-sm text-gray-600">
                        <p className="font-medium">{riwayat.posisi}</p>
                        <p>{riwayat.nama_perusahaan}</p>
                      </div>
                    )}
                    
                    {riwayat.status_baru === 'KULIAH' && riwayat.nama_universitas && (
                      <div className="text-sm text-gray-600">
                        <p className="font-medium">{riwayat.jurusan_kuliah}</p>
                        <p>{riwayat.nama_universitas}</p>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
            
            {riwayatList.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                Belum ada data riwayat status
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}