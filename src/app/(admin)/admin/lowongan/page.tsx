// app/(admin)/admin/lowongan/page.tsx
"use client";

import { useState, useEffect } from "react";
import {
  Plus,
  Search,
  Filter,
  ChevronLeft,
  ChevronRight,
  Edit,
  Trash2,
  Eye,
  Briefcase,
  DollarSign,
  MapPin,
  Calendar,
  Building,
  Users,
  TrendingUp,
  Clock,
  MoreVertical,
  CheckCircle,
  XCircle,
  AlertCircle,
  RefreshCw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Progress } from "@/components/ui/progress";

interface Lowongan {
  id: string;
  perusahaan_id: string;
  judul: string;
  deskripsi: string;
  persyaratan: string | null;
  lokasi: string | null;
  gaji_minimal: number | null;
  gaji_maksimal: number | null;
  tipe_pekerjaan: "FULLTIME" | "PARTTIME" | "MAGANG" | "FREELANCE" | "KONTRAK";
  tanggal_berakhir: string | null;
  is_active: boolean;
  dibuat_pada: string;
  diperbarui_pada: string;
  perusahaan?: {
    id: string;
    nama: string;
    logo?: string;
  };
}

const tipePekerjaanConfig: Record<
  string,
  { label: string; color: string; icon: any }
> = {
  FULLTIME: { label: "Full Time", color: "bg-blue-500", icon: Briefcase },
  PARTTIME: { label: "Part Time", color: "bg-green-500", icon: Clock },
  MAGANG: { label: "Magang", color: "bg-yellow-500", icon: TrendingUp },
  FREELANCE: { label: "Freelance", color: "bg-purple-500", icon: Users },
  KONTRAK: { label: "Kontrak", color: "bg-orange-500", icon: Briefcase },
};

export default function LowonganDashboard() {
  const [lowonganList, setLowonganList] = useState<Lowongan[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalData, setTotalData] = useState(0);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMode, setDialogMode] = useState<"create" | "edit" | "view">(
    "create"
  );
  const [selectedLowongan, setSelectedLowongan] = useState<Lowongan | null>(
    null
  );
  const [searchTerm, setSearchTerm] = useState("");
  const [filterTipe, setFilterTipe] = useState<string>("");
  const [filterStatus, setFilterStatus] = useState<string>("");
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    judul: "",
    deskripsi: "",
    persyaratan: "",
    lokasi: "",
    gaji_minimal: "",
    gaji_maksimal: "",
    tipe_pekerjaan: "FULLTIME",
    tanggal_berakhir: "",
    is_active: true,
  });

  useEffect(() => {
    fetchLowongan();
  }, [currentPage, filterTipe, filterStatus]);

  const fetchLowongan = async () => {
    setLoading(true);
    try {
      let url = `/api/lowongan?page=${currentPage}&limit=10`;
      if (searchTerm) url += `&search=${encodeURIComponent(searchTerm)}`;
      if (filterTipe) url += `&tipe=${filterTipe}`;
      if (filterStatus) url += `&status=${filterStatus}`;

      const response = await fetch(url);
      const result = await response.json();

      if (result.success) {
        setLowonganList(result.data);
        setTotalData(result.pagination.total);
        setTotalPages(result.pagination.totalPages);
      } else {
        toast.error(result.error || "Gagal mengambil data");
      }
    } catch (error) {
      console.error("Error fetching lowongan:", error);
      toast.error("Gagal mengambil data lowongan");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const submitData = {
        judul: formData.judul,
        deskripsi: formData.deskripsi,
        persyaratan: formData.persyaratan || null,
        lokasi: formData.lokasi || null,
        gaji_minimal: formData.gaji_minimal
          ? parseInt(formData.gaji_minimal)
          : null,
        gaji_maksimal: formData.gaji_maksimal
          ? parseInt(formData.gaji_maksimal)
          : null,
        tipe_pekerjaan: formData.tipe_pekerjaan,
        tanggal_berakhir: formData.tanggal_berakhir || null,
        is_active: formData.is_active,
      };

      let response;
      if (dialogMode === "create") {
        response = await fetch("/api/lowongan", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(submitData),
        });
      } else {
        response = await fetch(`/api/lowongan?id=${selectedLowongan?.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(submitData),
        });
      }

      if (response.ok) {
        toast.success(
          dialogMode === "create"
            ? "Lowongan berhasil ditambahkan"
            : "Lowongan berhasil diupdate"
        );
        setDialogOpen(false);
        fetchLowongan();
        resetForm();
      } else {
        const error = await response.json();
        toast.error(error.error || "Terjadi kesalahan");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      toast.error("Terjadi kesalahan saat menyimpan data");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const response = await fetch(`/api/lowongan?id=${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        toast.success("Lowongan berhasil dihapus");
        fetchLowongan();
        setDeleteDialogOpen(false);
        setDeletingId(null);
      } else {
        toast.error("Gagal menghapus lowongan");
      }
    } catch (error) {
      console.error("Error deleting:", error);
      toast.error("Terjadi kesalahan saat menghapus");
    }
  };

  const resetForm = () => {
    setFormData({
      judul: "",
      deskripsi: "",
      persyaratan: "",
      lokasi: "",
      gaji_minimal: "",
      gaji_maksimal: "",
      tipe_pekerjaan: "FULLTIME",
      tanggal_berakhir: "",
      is_active: true,
    });
    setSelectedLowongan(null);
  };

  const openEditDialog = (lowongan: Lowongan) => {
    setSelectedLowongan(lowongan);
    setFormData({
      judul: lowongan.judul,
      deskripsi: lowongan.deskripsi,
      persyaratan: lowongan.persyaratan || "",
      lokasi: lowongan.lokasi || "",
      gaji_minimal: lowongan.gaji_minimal?.toString() || "",
      gaji_maksimal: lowongan.gaji_maksimal?.toString() || "",
      tipe_pekerjaan: lowongan.tipe_pekerjaan,
      tanggal_berakhir: lowongan.tanggal_berakhir || "",
      is_active: lowongan.is_active,
    });
    setDialogMode("edit");
    setDialogOpen(true);
  };

  const openViewDialog = (lowongan: Lowongan) => {
    setSelectedLowongan(lowongan);
    setDialogMode("view");
    setDialogOpen(true);
  };

  const formatDate = (date: string | null) => {
    if (!date) return "-";
    return new Date(date).toLocaleDateString("id-ID", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const formatCurrency = (value: number | null) => {
    if (!value) return "-";
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(value);
  };

  const getTipePekerjaanBadge = (tipe: string) => {
    const config = tipePekerjaanConfig[tipe];
    return (
      <Badge className={`${config.color} text-white`}>
        <config.icon className="w-3 h-3 mr-1" />
        {config.label}
      </Badge>
    );
  };

  // Statistics
  const stats = {
    total: lowonganList.length,
    aktif: lowonganList.filter((l) => l.is_active).length,
    nonaktif: lowonganList.filter((l) => !l.is_active).length,
    fulltime: lowonganList.filter((l) => l.tipe_pekerjaan === "FULLTIME").length,
    parttime: lowonganList.filter((l) => l.tipe_pekerjaan === "PARTTIME").length,
    magang: lowonganList.filter((l) => l.tipe_pekerjaan === "MAGANG").length,
    freelance: lowonganList.filter((l) => l.tipe_pekerjaan === "FREELANCE")
      .length,
    kontrak: lowonganList.filter((l) => l.tipe_pekerjaan === "KONTRAK").length,
  };

  const gajiRataPrata =
    lowonganList.length > 0
      ? Math.round(
          lowonganList
            .filter((l) => l.gaji_minimal && l.gaji_maksimal)
            .reduce((acc, l) => acc + ((l.gaji_minimal! + l.gaji_maksimal!) / 2), 0) /
            lowonganList.filter((l) => l.gaji_minimal && l.gaji_maksimal).length
        )
      : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-start flex-wrap gap-4">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Manajemen Lowongan
              </h1>
              <p className="text-gray-600 mt-2">
                Kelola data lowongan pekerjaan dan magang secara terpusat
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={fetchLowongan}>
                <RefreshCw className="w-4 h-4 mr-2" />
                Refresh
              </Button>
              <Button
                onClick={() => {
                  resetForm();
                  setDialogMode("create");
                  setDialogOpen(true);
                }}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              >
                <Plus className="w-4 h-4 mr-2" />
                Tambah Lowongan
              </Button>
            </div>
          </div>
        </div>

        {/* Main Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
            <CardContent className="pt-6">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-blue-100 text-sm">Total Lowongan</p>
                  <p className="text-3xl font-bold mt-1">{stats.total}</p>
                </div>
                <Briefcase className="w-10 h-10 text-blue-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
            <CardContent className="pt-6">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-green-100 text-sm">Lowongan Aktif</p>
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
                  <p className="text-purple-100 text-sm">Lowongan Nonaktif</p>
                  <p className="text-3xl font-bold mt-1">{stats.nonaktif}</p>
                </div>
                <XCircle className="w-10 h-10 text-purple-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white">
            <CardContent className="pt-6">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-orange-100 text-sm">Gaji Rata-rata</p>
                  <p className="text-lg font-bold mt-1">
                    {formatCurrency(gajiRataPrata)}
                  </p>
                </div>
                <DollarSign className="w-10 h-10 text-orange-200" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tipe Pekerjaan Distribution Cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
          <Card className="text-center hover:shadow-md transition-shadow bg-gradient-to-br from-blue-50 to-blue-100">
            <CardContent className="pt-6">
              <Briefcase className="w-8 h-8 mx-auto mb-2 text-blue-600" />
              <p className="text-2xl font-bold text-blue-700">
                {stats.fulltime}
              </p>
              <p className="text-sm text-gray-600">Full Time</p>
            </CardContent>
          </Card>

          <Card className="text-center hover:shadow-md transition-shadow bg-gradient-to-br from-green-50 to-green-100">
            <CardContent className="pt-6">
              <Clock className="w-8 h-8 mx-auto mb-2 text-green-600" />
              <p className="text-2xl font-bold text-green-700">
                {stats.parttime}
              </p>
              <p className="text-sm text-gray-600">Part Time</p>
            </CardContent>
          </Card>

          <Card className="text-center hover:shadow-md transition-shadow bg-gradient-to-br from-yellow-50 to-yellow-100">
            <CardContent className="pt-6">
              <TrendingUp className="w-8 h-8 mx-auto mb-2 text-yellow-600" />
              <p className="text-2xl font-bold text-yellow-700">
                {stats.magang}
              </p>
              <p className="text-sm text-gray-600">Magang</p>
            </CardContent>
          </Card>

          <Card className="text-center hover:shadow-md transition-shadow bg-gradient-to-br from-purple-50 to-purple-100">
            <CardContent className="pt-6">
              <Users className="w-8 h-8 mx-auto mb-2 text-purple-600" />
              <p className="text-2xl font-bold text-purple-700">
                {stats.freelance}
              </p>
              <p className="text-sm text-gray-600">Freelance</p>
            </CardContent>
          </Card>

          <Card className="text-center hover:shadow-md transition-shadow bg-gradient-to-br from-orange-50 to-orange-100">
            <CardContent className="pt-6">
              <Calendar className="w-8 h-8 mx-auto mb-2 text-orange-600" />
              <p className="text-2xl font-bold text-orange-700">
                {stats.kontrak}
              </p>
              <p className="text-sm text-gray-600">Kontrak</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Filter Data</CardTitle>
            <CardDescription>Cari dan filter data lowongan</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <div>
                <Label>Cari Lowongan</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Cari judul, lokasi..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9"
                    onKeyPress={(e) => e.key === "Enter" && fetchLowongan()}
                  />
                </div>
              </div>

              <div>
                <Label>Filter Tipe Pekerjaan</Label>
                <Select
                  value={filterTipe}
                  onValueChange={(value: string | null) =>
                    setFilterTipe(value || "")
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Semua Tipe" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">Semua Tipe</SelectItem>
                    <SelectItem value="FULLTIME">Full Time</SelectItem>
                    <SelectItem value="PARTTIME">Part Time</SelectItem>
                    <SelectItem value="MAGANG">Magang</SelectItem>
                    <SelectItem value="FREELANCE">Freelance</SelectItem>
                    <SelectItem value="KONTRAK">Kontrak</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Filter Status</Label>
                <Select
                  value={filterStatus}
                  onValueChange={(value: string | null) =>
                    setFilterStatus(value || "")
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Semua Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">Semua Status</SelectItem>
                    <SelectItem value="aktif">Aktif</SelectItem>
                    <SelectItem value="nonaktif">Nonaktif</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div></div>

              <div className="flex gap-2 items-end">
                <Button onClick={fetchLowongan} className="flex-1">
                  <Filter className="w-4 h-4 mr-2" />
                  Terapkan
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabel Lowongan */}
        <Card>
          <CardHeader>
            <CardTitle>Daftar Lowongan</CardTitle>
            <CardDescription>
              Menampilkan {totalData} lowongan terdaftar dalam sistem
            </CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex justify-center py-12">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              </div>
            ) : lowonganList.length === 0 ? (
              <div className="text-center py-12">
                <Briefcase className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-500">Belum ada data lowongan</p>
                <Button
                  variant="link"
                  onClick={() => {
                    resetForm();
                    setDialogMode("create");
                    setDialogOpen(true);
                  }}
                  className="mt-2"
                >
                  Tambah lowongan pertama
                </Button>
              </div>
            ) : (
              <>
                <div className="rounded-md border overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-gray-50">
                        <TableHead className="w-[250px]">Judul</TableHead>
                        <TableHead>Tipe Pekerjaan</TableHead>
                        <TableHead>Lokasi</TableHead>
                        <TableHead>Gaji</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Tanggal Berakhir</TableHead>
                        <TableHead className="text-right">Aksi</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {lowonganList.map((lowongan) => (
                        <TableRow
                          key={lowongan.id}
                          className="hover:bg-gray-50"
                        >
                          <TableCell>
                            <div>
                              <p className="font-semibold text-gray-900">
                                {lowongan.judul}
                              </p>
                              <p className="text-xs text-gray-500">
                                {lowongan.perusahaan?.nama || "Perusahaan"}
                              </p>
                            </div>
                          </TableCell>
                          <TableCell>
                            {getTipePekerjaanBadge(lowongan.tipe_pekerjaan)}
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1">
                              <MapPin className="w-3 h-3 text-gray-400" />
                              <span className="text-sm">
                                {lowongan.lokasi || "-"}
                              </span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="text-sm">
                              {lowongan.gaji_minimal && lowongan.gaji_maksimal ? (
                                <div className="space-y-1">
                                  <p className="font-medium">
                                    {formatCurrency(lowongan.gaji_minimal)} -{" "}
                                    {formatCurrency(lowongan.gaji_maksimal)}
                                  </p>
                                </div>
                              ) : (
                                "-"
                              )}
                            </div>
                          </TableCell>
                          <TableCell>
                            <div>
                              {lowongan.is_active ? (
                                <Badge
                                  variant="outline"
                                  className="bg-green-50 text-green-700 border-green-200"
                                >
                                  <CheckCircle className="w-3 h-3 mr-1" />
                                  Aktif
                                </Badge>
                              ) : (
                                <Badge
                                  variant="outline"
                                  className="bg-red-50 text-red-700 border-red-200"
                                >
                                  <XCircle className="w-3 h-3 mr-1" />
                                  Nonaktif
                                </Badge>
                              )}
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="text-sm">
                              {formatDate(lowongan.tanggal_berakhir)}
                            </div>
                          </TableCell>
                          <TableCell className="text-right">
                            <DropdownMenu>
                              <DropdownMenuTrigger>
                                <MoreVertical className="w-4 h-4" />
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem
                                  onClick={() => openViewDialog(lowongan)}
                                >
                                  <Eye className="w-4 h-4 mr-2" />
                                  Lihat Detail
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                  onClick={() => openEditDialog(lowongan)}
                                >
                                  <Edit className="w-4 h-4 mr-2" />
                                  Edit
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem
                                  onClick={() => {
                                    setDeletingId(lowongan.id);
                                    setDeleteDialogOpen(true);
                                  }}
                                  className="text-red-600"
                                >
                                  <Trash2 className="w-4 h-4 mr-2" />
                                  Hapus
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>

                {/* Pagination */}
                <div className="flex items-center justify-between mt-4">
                  <div className="text-sm text-gray-600">
                    Menampilkan {lowonganList.length} dari {totalData} data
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
                      onClick={() =>
                        setCurrentPage((p) => Math.min(totalPages, p + 1))
                      }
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

      {/* Form Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {dialogMode === "create" && "Tambah Lowongan Baru"}
              {dialogMode === "edit" && "Edit Data Lowongan"}
              {dialogMode === "view" && "Detail Lowongan"}
            </DialogTitle>
            <DialogDescription>
              {dialogMode === "create" &&
                "Isi form berikut untuk menambahkan lowongan baru"}
              {dialogMode === "edit" && "Edit data lowongan yang sudah ada"}
              {dialogMode === "view" && "Informasi lengkap data lowongan"}
            </DialogDescription>
          </DialogHeader>

          {dialogMode === "view" && selectedLowongan ? (
            <div className="space-y-6">
              <div className="p-4 bg-gray-50 rounded-lg">
                <h3 className="text-xl font-bold text-gray-900">
                  {selectedLowongan.judul}
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  {selectedLowongan.perusahaan?.nama || "Perusahaan"}
                </p>
                <div className="flex gap-2 mt-3">
                  {getTipePekerjaanBadge(selectedLowongan.tipe_pekerjaan)}
                  {selectedLowongan.is_active ? (
                    <Badge
                      variant="outline"
                      className="bg-green-50 text-green-700"
                    >
                      Aktif
                    </Badge>
                  ) : (
                    <Badge variant="outline" className="bg-red-50 text-red-700">
                      Nonaktif
                    </Badge>
                  )}
                </div>
              </div>

              <Tabs defaultValue="deskripsi" className="mt-4">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="deskripsi">Deskripsi</TabsTrigger>
                  <TabsTrigger value="persyaratan">Persyaratan</TabsTrigger>
                  <TabsTrigger value="detail">Detail</TabsTrigger>
                  <TabsTrigger value="waktu">Waktu</TabsTrigger>
                </TabsList>

                <TabsContent value="deskripsi" className="space-y-4 mt-4">
                  <div>
                    <Label className="text-gray-500">Deskripsi</Label>
                    <p className="text-gray-900 whitespace-pre-wrap">
                      {selectedLowongan.deskripsi}
                    </p>
                  </div>
                </TabsContent>

                <TabsContent value="persyaratan" className="space-y-4 mt-4">
                  <div>
                    <Label className="text-gray-500">Persyaratan</Label>
                    <p className="text-gray-900 whitespace-pre-wrap">
                      {selectedLowongan.persyaratan || "-"}
                    </p>
                  </div>
                </TabsContent>

                <TabsContent value="detail" className="space-y-4 mt-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-gray-500">Lokasi</Label>
                      <p className="font-medium">{selectedLowongan.lokasi || "-"}</p>
                    </div>
                    <div>
                      <Label className="text-gray-500">Tipe Pekerjaan</Label>
                      <p className="font-medium">
                        {tipePekerjaanConfig[selectedLowongan.tipe_pekerjaan]
                          .label}
                      </p>
                    </div>
                    <div>
                      <Label className="text-gray-500">Gaji Minimal</Label>
                      <p className="font-medium">
                        {formatCurrency(selectedLowongan.gaji_minimal)}
                      </p>
                    </div>
                    <div>
                      <Label className="text-gray-500">Gaji Maksimal</Label>
                      <p className="font-medium">
                        {formatCurrency(selectedLowongan.gaji_maksimal)}
                      </p>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="waktu" className="space-y-4 mt-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-gray-500">Dibuat Pada</Label>
                      <p className="font-medium">
                        {formatDate(selectedLowongan.dibuat_pada)}
                      </p>
                    </div>
                    <div>
                      <Label className="text-gray-500">Diperbarui Pada</Label>
                      <p className="font-medium">
                        {formatDate(selectedLowongan.diperbarui_pada)}
                      </p>
                    </div>
                    <div>
                      <Label className="text-gray-500">Tanggal Berakhir</Label>
                      <p className="font-medium">
                        {formatDate(selectedLowongan.tanggal_berakhir)}
                      </p>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-4">
                <div>
                  <Label>Judul Lowongan *</Label>
                  <Input
                    value={formData.judul}
                    onChange={(e) =>
                      setFormData({ ...formData, judul: e.target.value })
                    }
                    required
                    placeholder="Contoh: Junior Developer"
                  />
                </div>

                <div>
                  <Label>Deskripsi *</Label>
                  <Textarea
                    value={formData.deskripsi}
                    onChange={(e) =>
                      setFormData({ ...formData, deskripsi: e.target.value })
                    }
                    required
                    rows={4}
                    placeholder="Jelaskan deskripsi pekerjaan..."
                  />
                </div>

                <div>
                  <Label>Persyaratan</Label>
                  <Textarea
                    value={formData.persyaratan}
                    onChange={(e) =>
                      setFormData({ ...formData, persyaratan: e.target.value })
                    }
                    rows={3}
                    placeholder="Sebutkan persyaratan yang diperlukan..."
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Lokasi *</Label>
                    <Input
                      value={formData.lokasi}
                      onChange={(e) =>
                        setFormData({ ...formData, lokasi: e.target.value })
                      }
                      required
                      placeholder="Contoh: Jakarta, Depok"
                    />
                  </div>

                  <div>
                    <Label>Tipe Pekerjaan *</Label>
                    <Select
                      value={formData.tipe_pekerjaan}
                      onValueChange={(value: string | null) =>
                        setFormData({
                          ...formData,
                          tipe_pekerjaan:
                            (value as
                              | "FULLTIME"
                              | "PARTTIME"
                              | "MAGANG"
                              | "FREELANCE"
                              | "KONTRAK") || "FULLTIME",
                        })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="FULLTIME">Full Time</SelectItem>
                        <SelectItem value="PARTTIME">Part Time</SelectItem>
                        <SelectItem value="MAGANG">Magang</SelectItem>
                        <SelectItem value="FREELANCE">Freelance</SelectItem>
                        <SelectItem value="KONTRAK">Kontrak</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Gaji Minimal (IDR)</Label>
                    <Input
                      type="number"
                      value={formData.gaji_minimal}
                      onChange={(e) =>
                        setFormData({ ...formData, gaji_minimal: e.target.value })
                      }
                      placeholder="Contoh: 3000000"
                    />
                  </div>

                  <div>
                    <Label>Gaji Maksimal (IDR)</Label>
                    <Input
                      type="number"
                      value={formData.gaji_maksimal}
                      onChange={(e) =>
                        setFormData({ ...formData, gaji_maksimal: e.target.value })
                      }
                      placeholder="Contoh: 5000000"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Tanggal Berakhir</Label>
                    <Input
                      type="date"
                      value={formData.tanggal_berakhir}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          tanggal_berakhir: e.target.value,
                        })
                      }
                    />
                  </div>

                  <div>
                    <Label>Status</Label>
                    <Select
                      value={formData.is_active ? "aktif" : "nonaktif"}
                      onValueChange={(value: string | null) =>
                        setFormData({
                          ...formData,
                          is_active: (value || "aktif") === "aktif",
                        })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="aktif">Aktif</SelectItem>
                        <SelectItem value="nonaktif">Nonaktif</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setDialogOpen(false)}
                >
                  Batal
                </Button>
                <Button type="submit" disabled={loading}>
                  {loading
                    ? "Menyimpan..."
                    : dialogMode === "create"
                      ? "Simpan"
                      : "Update"}
                </Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Konfirmasi Hapus</AlertDialogTitle>
            <AlertDialogDescription>
              Apakah Anda yakin ingin menghapus lowongan ini? Tindakan ini tidak
              dapat dibatalkan.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Batal</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => handleDelete(deletingId!)}
              className="bg-red-600"
            >
              Hapus
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
