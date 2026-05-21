'use client';

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { ChevronLeft, ChevronRight, Eye, CheckCircle, XCircle, Users } from 'lucide-react';
import { PenggunaWithStatus } from '@/types/riwayat-status';
import { StatusBadge } from './StatusBadge';
import { Skeleton } from '@/components/ui/skeleton';

interface PenggunaStatusTableProps {
  data: PenggunaWithStatus[];
  loading: boolean;
  currentPage: number;
  totalPages: number;
  totalData: number;
  onPageChange: (page: number) => void;
  onViewDetail: (pengguna: PenggunaWithStatus) => void;
}

const getInitials = (name: string) => {
  return name.split(' ').map(word => word[0]).join('').toUpperCase().slice(0, 2);
};

export function PenggunaStatusTable({
  data,
  loading,
  currentPage,
  totalPages,
  totalData,
  onPageChange,
  onViewDetail,
}: PenggunaStatusTableProps) {
  if (loading) return <TableSkeleton />;
  if (data.length === 0) return <EmptyState />;

  return (
    <div className="space-y-4">
      {/* Desktop Table */}
      <div className="hidden lg:block rounded-lg border overflow-hidden">
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow>
              <TableHead className="w-[250px]">Pengguna</TableHead>
              <TableHead>NISN</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Angkatan</TableHead>
              <TableHead>Jurusan</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Status Akun</TableHead>
              <TableHead className="w-[70px] text-right">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((pengguna) => (
              <TableRow key={pengguna.id} className="hover:bg-muted/30 transition-colors">
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-500 text-white text-sm">
                        {getInitials(pengguna.nama)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-foreground">{pengguna.nama}</p>
                      <p className="text-xs text-muted-foreground">{pengguna.peran === 'alumni' ? 'Alumni' : 'Siswa'}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <span className="text-sm">{pengguna.nisn}</span>
                </TableCell>
                <TableCell>
                  <span className="text-sm truncate block max-w-[200px]">{pengguna.email}</span>
                </TableCell>
                <TableCell>
                  <span className="text-sm">{pengguna.angkatan || '-'}</span>
                </TableCell>
                <TableCell>
                  <span className="text-sm">{pengguna.jurusan || '-'}</span>
                </TableCell>
                <TableCell>
                  <StatusBadge status={pengguna.status_saat_ini} />
                </TableCell>
                <TableCell>
                  <Badge variant={pengguna.is_active ? "default" : "secondary"} className="text-xs gap-1">
                    {pengguna.is_active ? <CheckCircle className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                    {pengguna.is_active ? "Aktif" : "Nonaktif"}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="icon" onClick={() => onViewDetail(pengguna)}>
                    <Eye className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Mobile Cards */}
      <div className="grid grid-cols-1 gap-3 lg:hidden">
        {data.map((pengguna) => (
          <Card key={pengguna.id} className="overflow-hidden">
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3 flex-1">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-500 text-white">
                      {getInitials(pengguna.nama)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="font-semibold text-foreground">{pengguna.nama}</p>
                    <p className="text-xs text-muted-foreground">{pengguna.peran === 'alumni' ? 'Alumni' : 'Siswa'}</p>
                    <p className="text-xs text-muted-foreground mt-1">NISN: {pengguna.nisn}</p>
                  </div>
                </div>
                <Button variant="ghost" size="icon" onClick={() => onViewDetail(pengguna)}>
                  <Eye className="h-4 w-4" />
                </Button>
              </div>
              <div className="mt-3 pt-3 border-t space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Email:</span>
                  <span className="font-medium truncate max-w-[180px]">{pengguna.email}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Angkatan:</span>
                  <span className="font-medium">{pengguna.angkatan || '-'}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Jurusan:</span>
                  <span className="font-medium">{pengguna.jurusan || '-'}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground text-sm">Status:</span>
                  <StatusBadge status={pengguna.status_saat_ini} size="sm" />
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground text-sm">Akun:</span>
                  <Badge variant={pengguna.is_active ? "default" : "secondary"} className="text-xs gap-1">
                    {pengguna.is_active ? "Aktif" : "Nonaktif"}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="text-sm text-muted-foreground order-2 sm:order-1">
          Menampilkan {data.length} dari {totalData} data
        </div>
        <div className="flex gap-2 order-1 sm:order-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <div className="flex items-center gap-1">
            <span className="text-sm text-muted-foreground">Halaman</span>
            <Badge variant="secondary" className="font-mono">{currentPage}</Badge>
            <span className="text-sm text-muted-foreground">dari {totalPages}</span>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}

function TableSkeleton() {
  return (
    <div className="space-y-4">
      {[...Array(5)].map((_, i) => (
        <div key={i} className="flex items-center gap-4 p-4 border-b">
          <Skeleton className="h-10 w-10 rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-3 w-24" />
          </div>
          <Skeleton className="h-5 w-16" />
          <Skeleton className="h-5 w-20" />
          <Skeleton className="h-5 w-16" />
          <Skeleton className="h-8 w-8" />
        </div>
      ))}
    </div>
  );
}

function EmptyState() {
  return (
    <div className="text-center py-12">
      <Users className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
      <p className="text-muted-foreground">Belum ada data pengguna</p>
    </div>
  );
}