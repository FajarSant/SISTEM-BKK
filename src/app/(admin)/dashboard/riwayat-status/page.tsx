// app/(admin)/dashboard/pengguna-status/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { 
  Search, Filter, ChevronLeft, ChevronRight, Eye,
  Briefcase, GraduationCap, School, UserCircle, 
  Building, Mail, Phone, Calendar, TrendingUp,
  Users, CheckCircle, XCircle, DollarSign, BookOpen
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { toast } from 'sonner';

interface StatusTerbaru {
  status: string;
  tanggal_mulai: string;
  tanggal_selesai: string | null;
  detail: {
    nama_perusahaan?: string;
    posisi?: string;
    gaji_perkiraan?: number;
    nama_universitas?: string;
    jurusan_kuliah?: string;
    semester?: number;
  } | null;
  keterangan: string | null;
}

interface PenggunaWithStatus {
  id: string;
  nisn: string;
  nama: string;
  email: string;
  peran: string;
  telepon: string | null;
  angkatan: number | null;
  jurusan: string | null;
  is_active: boolean;
  status_saat_ini: string;
  status_terbaru: StatusTerbaru | null;
}

const statusConfig: Record<string, { label: string; color: string; icon: any; bgLight: string }> = {
  SEKOLAH: { 
    label: 'Sekolah', 
    color: 'bg-blue-600', 
    icon: School,
    bgLight: 'bg-blue-50 text-blue-700'
  },
  KULIAH: { 
    label: 'Kuliah', 
    color: 'bg-purple-600', 
    icon: GraduationCap,
    bgLight: 'bg-purple-50 text-purple-700'
  },
  BEKERJA: { 
    label: 'Bekerja', 
    color: 'bg-green-600', 
    icon: Briefcase,
    bgLight: 'bg-green-50 text-green-700'
  },
  MENGANGGUR: { 
    label: 'Menganggur', 
    color: 'bg-red-600', 
    icon: UserCircle,
    bgLight: 'bg-red-50 text-red-700'
  },
  MAGANG: { 
    label: 'Magang', 
    color: 'bg-yellow-600', 
    icon: Briefcase,
    bgLight: 'bg-yellow-50 text-yellow-700'
  },
};

export default function PenggunaStatusDashboard() {
  const [penggunaList, setPenggunaList] = useState<PenggunaWithStatus[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalData, setTotalData] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('');
  const [selectedPengguna, setSelectedPengguna] = useState<PenggunaWithStatus | null>(null);
  const [detailDialogOpen, setDetailDialogOpen] = useState(false);

  useEffect(() => {
    fetchPenggunaWithStatus();
  }, [currentPage, filterStatus]);

  const fetchPenggunaWithStatus = async () => {
    setLoading(true);
    try {
      let url = `/api/riwayat-status?page=${currentPage}&limit=10`;
      if (searchTerm) url += `&search=${encodeURIComponent(searchTerm)}`;
      if (filterStatus) url += `&status=${filterStatus}`;
      
      const response = await fetch(url);
      const result = await response.json();
      
      if (result.success) {
        setPenggunaList(result.data);
        setTotalData(result.pagination.total);
        setTotalPages(result.pagination.totalPages);
      } else {
        toast.error(result.error || 'Gagal mengambil data');
      }
    } catch (error) {
      console.error('Error fetching data:', error);
      toast.error('Gagal mengambil data pengguna');
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: string, isActive: boolean = true) => {
    const config = statusConfig[status];
    if (!config) return <Badge>{status}</Badge>;
    
    return (
      <Badge className={`${config.bgLight} border-0`}>
        <config.icon className="w-3 h-3 mr-1" />
        {config.label}
      </Badge>
    );
  };

  const getActiveBadge = (isActive: boolean) => {
    return isActive ? (
      <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
        <CheckCircle className="w-3 h-3 mr-1" />
        Aktif
      </Badge>
    ) : (
      <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">
        <XCircle className="w-3 h-3 mr-1" />
        Nonaktif
      </Badge>
    );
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

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const getStatusDetailComponent = (status: StatusTerbaru | null) => {
    if (!status) return <p className="text-gray-500 text-sm">Belum ada riwayat status</p>;
    
    switch (status.status) {
      case 'BEKERJA':
        return (
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm">
              <Building className="w-4 h-4 text-gray-500" />
              <span className="font-medium">{status.detail?.nama_perusahaan || '-'}</span>
            </div>
            <div className="text-sm text-gray-600 pl-6">
              Posisi: {status.detail?.posisi || '-'}
            </div>
            {status.detail?.gaji_perkiraan && (
              <div className="flex items-center gap-2 text-sm text-green-600 pl-6">
                <DollarSign className="w-4 h-4" />
                {formatCurrency(status.detail.gaji_perkiraan)}
              </div>
            )}
          </div>
        );
      case 'KULIAH':
        return (
          <div className="space-y-2">
            <div className="font-medium text-sm">{status.detail?.nama_universitas || '-'}</div>
            <div className="text-sm text-gray-600 pl-2">
              Jurusan: {status.detail?.jurusan_kuliah || '-'}
            </div>
            <div className="text-sm text-gray-600 pl-2">
              Semester: {status.detail?.semester || '-'}
            </div>
          </div>
        );
      default:
        return <p className="text-gray-500 text-sm">Tidak ada detail tambahan</p>;
    }
  };

  // Statistics
  const stats = {
    total: penggunaList.length,
    aktif: penggunaList.filter(p => p.is_active).length,
    nonaktif: penggunaList.filter(p => !p.is_active).length,
    bekerja: penggunaList.filter(p => p.status_saat_ini === 'BEKERJA').length,
    kuliah: penggunaList.filter(p => p.status_saat_ini === 'KULIAH').length,
    sekolah: penggunaList.filter(p => p.status_saat_ini === 'SEKOLAH').length,
    menganggur: penggunaList.filter(p => p.status_saat_ini === 'MENGANGGUR').length,
    magang: penggunaList.filter(p => p.status_saat_ini === 'MAGANG').length,
  };

  const statusPercentages = {
    bekerja: (stats.bekerja / stats.total) * 100 || 0,
    kuliah: (stats.kuliah / stats.total) * 100 || 0,
    sekolah: (stats.sekolah / stats.total) * 100 || 0,
    menganggur: (stats.menganggur / stats.total) * 100 || 0,
    magang: (stats.magang / stats.total) * 100 || 0,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Dashboard Status Pengguna
              </h1>
              <p className="text-gray-600 mt-2">
                Pantau status terkini siswa dan alumni secara real-time
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => fetchPenggunaWithStatus()}>
                <TrendingUp className="w-4 h-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
            <CardContent className="pt-6">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-blue-100 text-sm">Total Pengguna</p>
                  <p className="text-3xl font-bold mt-1">{stats.total}</p>
                </div>
                <Users className="w-10 h-10 text-blue-200" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
            <CardContent className="pt-6">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-green-100 text-sm">Pengguna Aktif</p>
                  <p className="text-3xl font-bold mt-1">{stats.aktif}</p>
                </div>
                <CheckCircle className="w-10 h-10 text-green-200" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
            <CardContent className="pt-6">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-purple-100 text-sm">Bekerja & Kuliah</p>
                  <p className="text-3xl font-bold mt-1">{stats.bekerja + stats.kuliah}</p>
                </div>
                <Briefcase className="w-10 h-10 text-purple-200" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white">
            <CardContent className="pt-6">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-orange-100 text-sm">Tingkat Penyerapan</p>
                  <p className="text-3xl font-bold mt-1">
                    {Math.round((stats.bekerja / (stats.total || 1)) * 100)}%
                  </p>
                </div>
                <TrendingUp className="w-10 h-10 text-orange-200" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Status Distribution Progress */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Distribusi Status</CardTitle>
            <CardDescription>Persentase status pengguna saat ini</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="flex items-center gap-2">
                    <Briefcase className="w-4 h-4 text-green-600" />
                    Bekerja
                  </span>
                  <span className="font-medium">{Math.round(statusPercentages.bekerja)}%</span>
                </div>
                <Progress value={statusPercentages.bekerja} className="h-2 bg-green-100" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-purple-600" />
                    Kuliah
                  </span>
                  <span className="font-medium">{Math.round(statusPercentages.kuliah)}%</span>
                </div>
                <Progress value={statusPercentages.kuliah} className="h-2 bg-purple-100" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="flex items-center gap-2">
                    <School className="w-4 h-4 text-blue-600" />
                    Sekolah
                  </span>
                  <span className="font-medium">{Math.round(statusPercentages.sekolah)}%</span>
                </div>
                <Progress value={statusPercentages.sekolah} className="h-2 bg-blue-100" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="flex items-center gap-2">
                    <UserCircle className="w-4 h-4 text-red-600" />
                    Menganggur
                  </span>
                  <span className="font-medium">{Math.round(statusPercentages.menganggur)}%</span>
                </div>
                <Progress value={statusPercentages.menganggur} className="h-2 bg-red-100" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="flex items-center gap-2">
                    <Briefcase className="w-4 h-4 text-yellow-600" />
                    Magang
                  </span>
                  <span className="font-medium">{Math.round(statusPercentages.magang)}%</span>
                </div>
                <Progress value={statusPercentages.magang} className="h-2 bg-yellow-100" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Filters */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Filter Data</CardTitle>
            <CardDescription>Cari dan filter berdasarkan nama atau status</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label>Cari Pengguna</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Cari nama, NISN, atau email..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9"
                    onKeyPress={(e) => e.key === 'Enter' && fetchPenggunaWithStatus()}
                  />
                </div>
              </div>

              <div>
                <Label>Filter Status</Label>
                <Select value={filterStatus} onValueChange={(value: string | null) => setFilterStatus(value || '')}>
                  <SelectTrigger>
                    <SelectValue placeholder="Semua Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">Semua Status</SelectItem>
                    <SelectItem value="SEKOLAH">Sekolah</SelectItem>
                    <SelectItem value="KULIAH">Kuliah</SelectItem>
                    <SelectItem value="BEKERJA">Bekerja</SelectItem>
                    <SelectItem value="MENGANGGUR">Menganggur</SelectItem>
                    <SelectItem value="MAGANG">Magang</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex gap-2 items-end">
                <Button onClick={fetchPenggunaWithStatus} className="flex-1">
                  <Filter className="w-4 h-4 mr-2" />
                  Terapkan Filter
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabel Pengguna */}
        <Card>
          <CardHeader>
            <CardTitle>Daftar Pengguna & Status Terkini</CardTitle>
            <CardDescription>
              Menampilkan {totalData} pengguna dengan status terbaru
            </CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex justify-center py-12">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              </div>
            ) : penggunaList.length === 0 ? (
              <div className="text-center py-12">
                <Users className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-500">Belum ada data pengguna</p>
              </div>
            ) : (
              <>
                <div className="rounded-md border overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-gray-50">
                        <TableHead className="w-[250px]">Pengguna</TableHead>
                        <TableHead>Info Akademik</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Detail Status</TableHead>
                        <TableHead>Periode</TableHead>
                        <TableHead className="text-right">Aksi</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {penggunaList.map((pengguna) => (
                        <TableRow key={pengguna.id} className="hover:bg-gray-50 cursor-pointer">
                          <TableCell>
                            <div className="flex items-center gap-3">
                              <Avatar className="h-10 w-10">
                                <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-500 text-white">
                                  {getInitials(pengguna.nama)}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <p className="font-semibold text-gray-900">{pengguna.nama}</p>
                                <p className="text-xs text-gray-500">NISN: {pengguna.nisn}</p>
                                <div className="flex items-center gap-1 mt-1 text-xs text-gray-500">
                                  <Mail className="w-3 h-3" />
                                  {pengguna.email}
                                </div>
                                {pengguna.telepon && (
                                  <div className="flex items-center gap-1 text-xs text-gray-500">
                                    <Phone className="w-3 h-3" />
                                    {pengguna.telepon}
                                  </div>
                                )}
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="text-sm">
                              {pengguna.angkatan && (
                                <p className="font-medium">Angkatan {pengguna.angkatan}</p>
                              )}
                              {pengguna.jurusan && (
                                <p className="text-gray-600 text-xs mt-1">{pengguna.jurusan}</p>
                              )}
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="space-y-2">
                              {getStatusBadge(pengguna.status_saat_ini)}
                              {getActiveBadge(pengguna.is_active)}
                            </div>
                          </TableCell>
                          <TableCell>
                            {getStatusDetailComponent(pengguna.status_terbaru)}
                            {pengguna.status_terbaru?.keterangan && (
                              <p className="text-xs text-gray-500 mt-2 line-clamp-2 italic">
                                "{pengguna.status_terbaru.keterangan}"
                              </p>
                            )}
                          </TableCell>
                          <TableCell>
                            {pengguna.status_terbaru && (
                              <div className="text-xs">
                                <div className="flex items-center gap-1">
                                  <Calendar className="w-3 h-3" />
                                  {formatDate(pengguna.status_terbaru.tanggal_mulai)}
                                </div>
                                {pengguna.status_terbaru.tanggal_selesai && (
                                  <div className="flex items-center gap-1 mt-1 text-gray-500">
                                    <Calendar className="w-3 h-3" />
                                    s/d {formatDate(pengguna.status_terbaru.tanggal_selesai)}
                                  </div>
                                )}
                              </div>
                            )}
                          </TableCell>
                          <TableCell className="text-right">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => {
                                setSelectedPengguna(pengguna);
                                setDetailDialogOpen(true);
                              }}
                            >
                              <Eye className="w-4 h-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>

                {/* Pagination */}
                <div className="flex items-center justify-between mt-4">
                  <div className="text-sm text-gray-600">
                    Menampilkan {penggunaList.length} dari {totalData} data
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                      disabled={currentPage === 1}
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </Button>
                    <span className="px-3 py-1 text-sm">
                      Halaman {currentPage} dari {totalPages}
                    </span>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                      disabled={currentPage === totalPages}
                    >
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Detail Dialog */}
      <Dialog open={detailDialogOpen} onOpenChange={setDetailDialogOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl">Detail Pengguna</DialogTitle>
            <DialogDescription>
              Informasi lengkap data diri dan riwayat status
            </DialogDescription>
          </DialogHeader>
          
          {selectedPengguna && (
            <Tabs defaultValue="personal" className="mt-4">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="personal">Data Pribadi</TabsTrigger>
                <TabsTrigger value="academic">Akademik</TabsTrigger>
                <TabsTrigger value="status">Status & Riwayat</TabsTrigger>
              </TabsList>
              
              <TabsContent value="personal" className="space-y-4 mt-4">
                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                  <Avatar className="h-16 w-16">
                    <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-500 text-white text-xl">
                      {getInitials(selectedPengguna.nama)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="text-xl font-bold">{selectedPengguna.nama}</h3>
                    <p className="text-gray-500">NISN: {selectedPengguna.nisn}</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-gray-500">Email</Label>
                    <p className="font-medium">{selectedPengguna.email}</p>
                  </div>
                  <div>
                    <Label className="text-gray-500">Telepon</Label>
                    <p className="font-medium">{selectedPengguna.telepon || '-'}</p>
                  </div>
                  <div>
                    <Label className="text-gray-500">Status Akun</Label>
                    <div className="mt-1">{getActiveBadge(selectedPengguna.is_active)}</div>
                  </div>
                  <div>
                    <Label className="text-gray-500">Role</Label>
                    <p className="font-medium capitalize">{selectedPengguna.peran}</p>
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="academic" className="space-y-4 mt-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-gray-500">Angkatan</Label>
                    <p className="font-medium text-lg">{selectedPengguna.angkatan || '-'}</p>
                  </div>
                  <div>
                    <Label className="text-gray-500">Jurusan</Label>
                    <p className="font-medium">{selectedPengguna.jurusan || '-'}</p>
                  </div>
                  <div>
                    <Label className="text-gray-500">Status Saat Ini</Label>
                    <div className="mt-1">{getStatusBadge(selectedPengguna.status_saat_ini)}</div>
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="status" className="space-y-4 mt-4">
                <div>
                  <Label className="text-gray-500">Status Terbaru</Label>
                  <div className="mt-2 p-4 bg-gray-50 rounded-lg">
                    {selectedPengguna.status_terbaru ? (
                      <div className="space-y-3">
                        <div className="flex items-center gap-2">
                          {getStatusBadge(selectedPengguna.status_terbaru.status)}
                          <span className="text-sm text-gray-500">
                            sejak {formatDate(selectedPengguna.status_terbaru.tanggal_mulai)}
                          </span>
                        </div>
                        {getStatusDetailComponent(selectedPengguna.status_terbaru)}
                        {selectedPengguna.status_terbaru.keterangan && (
                          <div className="mt-3 pt-3 border-t">
                            <Label className="text-gray-500">Keterangan</Label>
                            <p className="mt-1 text-gray-700">{selectedPengguna.status_terbaru.keterangan}</p>
                          </div>
                        )}
                      </div>
                    ) : (
                      <p className="text-gray-500">Belum ada riwayat status</p>
                    )}
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}