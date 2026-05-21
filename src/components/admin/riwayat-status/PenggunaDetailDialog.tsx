// components/admin/riwayat-status/PenggunaDetailDialog.tsx
'use client';

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Calendar, Building, DollarSign, Mail, Phone, CheckCircle, XCircle, BookOpen, Briefcase, GraduationCap } from 'lucide-react';
import { PenggunaWithStatus } from '@/types/riwayat-status';
import { StatusBadge } from './StatusBadge';

interface PenggunaDetailDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  pengguna: PenggunaWithStatus | null;
}

const getInitials = (name: string) => {
  return name.split(' ').map(word => word[0]).join('').toUpperCase().slice(0, 2);
};

const formatDate = (date: string | null) => {
  if (!date) return '-';
  return new Date(date).toLocaleDateString('id-ID', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

const formatCurrency = (amount: number | null) => {
  if (!amount) return '-';
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export function PenggunaDetailDialog({ open, onOpenChange, pengguna }: PenggunaDetailDialogProps) {
  if (!pengguna) return null;

  const statusTerbaru = pengguna.status_terbaru;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">Detail Pengguna</DialogTitle>
          <DialogDescription>Informasi lengkap data diri dan riwayat status</DialogDescription>
        </DialogHeader>

        {/* Profile Header */}
        <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg">
          <Avatar className="h-16 w-16 border-2 border-white">
            <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-500 text-white text-xl">
              {getInitials(pengguna.nama)}
            </AvatarFallback>
          </Avatar>
          <div>
            <h3 className="text-xl font-bold">{pengguna.nama}</h3>
            <p className="text-sm text-muted-foreground">NISN: {pengguna.nisn}</p>
            <div className="flex flex-wrap gap-2 mt-2">
              <StatusBadge status={pengguna.status_saat_ini} />
              <Badge variant={pengguna.is_active ? "default" : "secondary"}>
                {pengguna.is_active ? <CheckCircle className="w-3 h-3 mr-1" /> : <XCircle className="w-3 h-3 mr-1" />}
                {pengguna.is_active ? "Aktif" : "Nonaktif"}
              </Badge>
            </div>
          </div>
        </div>

        {/* Personal Info */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Informasi Pribadi</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-muted-foreground shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">Email</p>
                  <p className="text-sm font-medium truncate">{pengguna.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-muted-foreground shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">Telepon</p>
                  <p className="text-sm font-medium">{pengguna.telepon || '-'}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">Angkatan</p>
                  <p className="text-sm font-medium">{pengguna.angkatan || '-'}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-muted-foreground shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">Jurusan</p>
                  <p className="text-sm font-medium">{pengguna.jurusan || '-'}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Status Terbaru */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Status Terbaru</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <StatusBadge status={pengguna.status_saat_ini} />
              <div className="text-sm text-muted-foreground">
                Mulai: {formatDate(statusTerbaru?.tanggal_mulai || null)}
              </div>
            </div>

            {statusTerbaru?.status === 'BEKERJA' && statusTerbaru.detail && 'nama_perusahaan' in statusTerbaru.detail && (
              <div className="p-4 bg-emerald-50 rounded-lg space-y-2">
                <div className="flex items-center gap-2">
                  <Building className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span className="font-medium">{statusTerbaru.detail.nama_perusahaan || '-'}</span>
                </div>
                <div className="pl-6 space-y-1">
                  <p className="text-sm">Posisi: {statusTerbaru.detail.posisi || '-'}</p>
                  {statusTerbaru.detail.gaji_perkiraan && (
                    <p className="text-sm text-emerald-600 flex items-center gap-1">
                      <DollarSign className="h-4 w-4" />
                      {formatCurrency(statusTerbaru.detail.gaji_perkiraan)}
                    </p>
                  )}
                </div>
              </div>
            )}

            {statusTerbaru?.status === 'KULIAH' && statusTerbaru.detail && 'nama_universitas' in statusTerbaru.detail && (
              <div className="p-4 bg-purple-50 rounded-lg space-y-2">
                <div className="flex items-center gap-2">
                  <GraduationCap className="h-4 w-4 text-purple-600 shrink-0" />
                  <span className="font-medium">{statusTerbaru.detail.nama_universitas || '-'}</span>
                </div>
                <div className="pl-6 space-y-1">
                  <p className="text-sm">Jurusan: {statusTerbaru.detail.jurusan_kuliah || '-'}</p>
                  <p className="text-sm">Semester: {statusTerbaru.detail.semester || '-'}</p>
                </div>
              </div>
            )}

            {statusTerbaru?.keterangan && (
              <div className="mt-2">
                <p className="text-xs text-muted-foreground mb-1">Keterangan:</p>
                <p className="text-sm text-muted-foreground">{statusTerbaru.keterangan}</p>
              </div>
            )}
          </CardContent>
        </Card>

        <Separator />

        <div className="flex justify-end">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Tutup
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}