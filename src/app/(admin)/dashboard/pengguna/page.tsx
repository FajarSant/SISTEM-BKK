// app/(admin)/dashboard/pengguna/page.tsx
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
  Users,
  UserCheck,
  UserX,
  Mail,
  Phone,
  Calendar,
  MapPin,
  GraduationCap,
  Briefcase,
  MoreVertical,
  Download,
  Upload,
  Shield,
  UserPlus,
  AlertCircle,
  CheckCircle,
  XCircle,
  TrendingUp,
  Award,
  BookOpen,
  Building,
  School,
  Calendar as CalendarIcon,
  BarChart3,
  PieChart,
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
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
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

interface Pengguna {
  id: string;
  nisn: string;
  nama: string;
  email: string;
  peran: "admin" | "siswa" | "alumni" | "guru";
  telepon: string | null;
  alamat: string | null;
  bio: string | null;
  tanggal_lahir: string | null;
  jenis_kelamin: "L" | "P" | null;
  angkatan: number | null;
  jurusan: string | null;
  status_saat_ini: "SEKOLAH" | "KULIAH" | "BEKERJA" | "MENGANGGUR" | "MAGANG";
  is_active: boolean;
  dibuat_pada: string;
  diperbarui_pada: string;
}

const roleConfig: Record<string, { label: string; color: string; icon: any }> =
  {
    admin: { label: "Admin", color: "bg-red-500", icon: Shield },
    siswa: { label: "Siswa", color: "bg-blue-500", icon: GraduationCap },
    alumni: { label: "Alumni", color: "bg-green-500", icon: Users },
    guru: { label: "Guru", color: "bg-purple-500", icon: BookOpen },
  };

const statusConfig: Record<
  string,
  { label: string; color: string; icon: any }
> = {
  SEKOLAH: {
    label: "Sekolah",
    color: "bg-blue-100 text-blue-700",
    icon: School,
  },
  KULIAH: {
    label: "Kuliah",
    color: "bg-purple-100 text-purple-700",
    icon: Building,
  },
  BEKERJA: {
    label: "Bekerja",
    color: "bg-green-100 text-green-700",
    icon: Briefcase,
  },
  MENGANGGUR: {
    label: "Menganggur",
    color: "bg-red-100 text-red-700",
    icon: UserX,
  },
  MAGANG: {
    label: "Magang",
    color: "bg-yellow-100 text-yellow-700",
    icon: Briefcase,
  },
};

const getAngkatanRange = () => {
  const currentYear = new Date().getFullYear();
  const endYear = currentYear - 1; // Tahun terakhir yang ditampilkan adalah tahun lalu
  const startYear = endYear - 4; // 5 tahun kebelakang
  const years = [];
  for (let year = startYear; year <= endYear; year++) {
    years.push(year);
  }
  return years;
};

export default function PenggunaDashboard() {
  const [penggunaList, setPenggunaList] = useState<Pengguna[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalData, setTotalData] = useState(0);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMode, setDialogMode] = useState<"create" | "edit" | "view">(
    "create",
  );
  const [selectedPengguna, setSelectedPengguna] = useState<Pengguna | null>(
    null,
  );
  const [searchTerm, setSearchTerm] = useState("");
  const [filterRole, setFilterRole] = useState<string>("");
  const [filterStatus, setFilterStatus] = useState<string>("");
  const [filterAngkatan, setFilterAngkatan] = useState<string>("");
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [angkatanRange] = useState(getAngkatanRange());
  const [formData, setFormData] = useState({
    nisn: "",
    nama: "",
    email: "",
    kata_sandi: "",
    peran: "siswa",
    telepon: "",
    alamat: "",
    bio: "",
    tanggal_lahir: "",
    jenis_kelamin: "",
    angkatan: "",
    jurusan: "",
    status_saat_ini: "SEKOLAH",
    is_active: true,
  });

  useEffect(() => {
    fetchPengguna();
  }, [currentPage, filterRole, filterStatus, filterAngkatan]);

  const fetchPengguna = async () => {
    setLoading(true);
    try {
      let url = `/api/pengguna?page=${currentPage}&limit=10`;
      if (searchTerm) url += `&search=${encodeURIComponent(searchTerm)}`;
      if (filterRole) url += `&peran=${filterRole}`;
      if (filterStatus) url += `&status=${filterStatus}`;
      if (filterAngkatan) url += `&angkatan=${filterAngkatan}`;

      const response = await fetch(url);
      const result = await response.json();

      if (result.success) {
        setPenggunaList(result.data);
        setTotalData(result.pagination.total);
        setTotalPages(result.pagination.totalPages);
      } else {
        toast.error(result.error || "Gagal mengambil data");
      }
    } catch (error) {
      console.error("Error fetching pengguna:", error);
      toast.error("Gagal mengambil data pengguna");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const submitData = {
        nisn: formData.nisn,
        nama: formData.nama,
        email: formData.email,
        kata_sandi: formData.kata_sandi || undefined,
        peran: formData.peran,
        telepon: formData.telepon || null,
        alamat: formData.alamat || null,
        bio: formData.bio || null,
        tanggal_lahir: formData.tanggal_lahir || null,
        jenis_kelamin: formData.jenis_kelamin || null,
        angkatan: formData.angkatan ? parseInt(formData.angkatan) : null,
        jurusan: formData.jurusan || null,
        status_saat_ini: formData.status_saat_ini,
        is_active: formData.is_active,
      };

      let response;
      if (dialogMode === "create") {
        response = await fetch("/api/pengguna", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(submitData),
        });
      } else {
        response = await fetch(`/api/pengguna?id=${selectedPengguna?.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(submitData),
        });
      }

      if (response.ok) {
        toast.success(
          dialogMode === "create"
            ? "Pengguna berhasil ditambahkan"
            : "Pengguna berhasil diupdate",
        );
        setDialogOpen(false);
        fetchPengguna();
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
      const response = await fetch(`/api/pengguna?id=${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        toast.success("Pengguna berhasil dihapus");
        fetchPengguna();
        setDeleteDialogOpen(false);
        setDeletingId(null);
      } else {
        toast.error("Gagal menghapus pengguna");
      }
    } catch (error) {
      console.error("Error deleting:", error);
      toast.error("Terjadi kesalahan saat menghapus");
    }
  };

  const resetForm = () => {
    setFormData({
      nisn: "",
      nama: "",
      email: "",
      kata_sandi: "",
      peran: "siswa",
      telepon: "",
      alamat: "",
      bio: "",
      tanggal_lahir: "",
      jenis_kelamin: "",
      angkatan: "",
      jurusan: "",
      status_saat_ini: "SEKOLAH",
      is_active: true,
    });
    setSelectedPengguna(null);
  };

  const openEditDialog = (pengguna: Pengguna) => {
    setSelectedPengguna(pengguna);
    setFormData({
      nisn: pengguna.nisn,
      nama: pengguna.nama,
      email: pengguna.email,
      kata_sandi: "",
      peran: pengguna.peran,
      telepon: pengguna.telepon || "",
      alamat: pengguna.alamat || "",
      bio: pengguna.bio || "",
      tanggal_lahir: pengguna.tanggal_lahir || "",
      jenis_kelamin: pengguna.jenis_kelamin || "",
      angkatan: pengguna.angkatan?.toString() || "",
      jurusan: pengguna.jurusan || "",
      status_saat_ini: pengguna.status_saat_ini,
      is_active: pengguna.is_active,
    });
    setDialogMode("edit");
    setDialogOpen(true);
  };

  const openViewDialog = (pengguna: Pengguna) => {
    setSelectedPengguna(pengguna);
    setDialogMode("view");
    setDialogOpen(true);
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const formatDate = (date: string | null) => {
    if (!date) return "-";
    return new Date(date).toLocaleDateString("id-ID", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const getRoleBadge = (role: string) => {
    const config = roleConfig[role];
    return (
      <Badge className={`${config.color} text-white`}>
        <config.icon className="w-3 h-3 mr-1" />
        {config.label}
      </Badge>
    );
  };

  const getStatusBadge = (status: string) => {
    const config = statusConfig[status];
    return (
      <Badge variant="outline" className={config.color}>
        <config.icon className="w-3 h-3 mr-1" />
        {config.label}
      </Badge>
    );
  };

  // Statistics berdasarkan angkatan (5 tahun terakhir)
  const getAngkatanStats = () => {
    const stats = angkatanRange.map((year) => ({
      tahun: year,
      total: penggunaList.filter((p) => p.angkatan === year).length,
      siswa: penggunaList.filter(
        (p) => p.angkatan === year && p.peran === "siswa",
      ).length,
      alumni: penggunaList.filter(
        (p) => p.angkatan === year && p.peran === "alumni",
      ).length,
      bekerja: penggunaList.filter(
        (p) => p.angkatan === year && p.status_saat_ini === "BEKERJA",
      ).length,
      kuliah: penggunaList.filter(
        (p) => p.angkatan === year && p.status_saat_ini === "KULIAH",
      ).length,
    }));
    return stats;
  };

  // Statistics umum
  const stats = {
    total: penggunaList.length,
    aktif: penggunaList.filter((p) => p.is_active).length,
    nonaktif: penggunaList.filter((p) => !p.is_active).length,
    siswa: penggunaList.filter((p) => p.peran === "siswa").length,
    alumni: penggunaList.filter((p) => p.peran === "alumni").length,
    guru: penggunaList.filter((p) => p.peran === "guru").length,
    admin: penggunaList.filter((p) => p.peran === "admin").length,
    bekerja: penggunaList.filter((p) => p.status_saat_ini === "BEKERJA").length,
    kuliah: penggunaList.filter((p) => p.status_saat_ini === "KULIAH").length,
    sekolah: penggunaList.filter((p) => p.status_saat_ini === "SEKOLAH").length,
    menganggur: penggunaList.filter((p) => p.status_saat_ini === "MENGANGGUR")
      .length,
    magang: penggunaList.filter((p) => p.status_saat_ini === "MAGANG").length,
  };

  const angkatanStats = getAngkatanStats();
  const maxTotal = Math.max(
    ...angkatanStats.map((s: (typeof angkatanStats)[number]) => s.total),
    1,
  );
  const penyerapanKerja =
    stats.siswa + stats.alumni > 0
      ? Math.round((stats.bekerja / (stats.siswa + stats.alumni)) * 100)
      : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-start flex-wrap gap-4">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Manajemen Pengguna
              </h1>
              <p className="text-gray-600 mt-2">
                Kelola data pengguna, siswa, alumni, dan guru secara terpusat
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={fetchPengguna}>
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
                <UserPlus className="w-4 h-4 mr-2" />
                Tambah Pengguna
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
                <UserCheck className="w-10 h-10 text-green-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
            <CardContent className="pt-6">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-purple-100 text-sm">Siswa & Alumni</p>
                  <p className="text-3xl font-bold mt-1">
                    {stats.siswa + stats.alumni}
                  </p>
                </div>
                <GraduationCap className="w-10 h-10 text-purple-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white">
            <CardContent className="pt-6">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-orange-100 text-sm">Terserap Kerja</p>
                  <p className="text-3xl font-bold mt-1">{penyerapanKerja}%</p>
                </div>
                <TrendingUp className="w-10 h-10 text-orange-200" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Angkatan Statistics Cards (5 Tahun Terakhir) */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                Statistik per Angkatan
              </h2>
              <p className="text-sm text-gray-500">
                5 tahun terakhir ({angkatanRange[0]} -{" "}
                {angkatanRange[angkatanRange.length - 1]})
              </p>
            </div>
            <Badge variant="outline" className="bg-blue-50">
              <CalendarIcon className="w-3 h-3 mr-1" />
              Update terbaru
            </Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {angkatanStats.map((stat: (typeof angkatanStats)[number]) => (
              <Card
                key={stat.tahun}
                className="hover:shadow-lg transition-all duration-300"
              >
                <CardContent className="pt-6">
                  <div className="text-center mb-3">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 text-white mb-2">
                      <CalendarIcon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">
                      Angkatan {stat.tahun}
                    </h3>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-600">Total</span>
                      <span className="font-semibold text-gray-900">
                        {stat.total}
                      </span>
                    </div>
                    <Progress
                      value={(stat.total / maxTotal) * 100}
                      className="h-1"
                    />

                    <div className="grid grid-cols-2 gap-2 mt-3 pt-3 border-t">
                      <div className="text-center">
                        <p className="text-xs text-gray-500">Siswa</p>
                        <p className="text-sm font-semibold text-blue-600">
                          {stat.siswa}
                        </p>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-gray-500">Alumni</p>
                        <p className="text-sm font-semibold text-green-600">
                          {stat.alumni}
                        </p>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-gray-500">Bekerja</p>
                        <p className="text-sm font-semibold text-emerald-600">
                          {stat.bekerja}
                        </p>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-gray-500">Kuliah</p>
                        <p className="text-sm font-semibold text-purple-600">
                          {stat.kuliah}
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Status Distribution Cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
          <Card className="text-center hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <Briefcase className="w-8 h-8 mx-auto mb-2 text-green-500" />
              <p className="text-2xl font-bold">{stats.bekerja}</p>
              <p className="text-sm text-gray-600">Bekerja</p>
            </CardContent>
          </Card>
          <Card className="text-center hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <Building className="w-8 h-8 mx-auto mb-2 text-purple-500" />
              <p className="text-2xl font-bold">{stats.kuliah}</p>
              <p className="text-sm text-gray-600">Kuliah</p>
            </CardContent>
          </Card>
          <Card className="text-center hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <School className="w-8 h-8 mx-auto mb-2 text-blue-500" />
              <p className="text-2xl font-bold">{stats.sekolah}</p>
              <p className="text-sm text-gray-600">Sekolah</p>
            </CardContent>
          </Card>
          <Card className="text-center hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <UserX className="w-8 h-8 mx-auto mb-2 text-red-500" />
              <p className="text-2xl font-bold">{stats.menganggur}</p>
              <p className="text-sm text-gray-600">Menganggur</p>
            </CardContent>
          </Card>
          <Card className="text-center hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <Briefcase className="w-8 h-8 mx-auto mb-2 text-yellow-500" />
              <p className="text-2xl font-bold">{stats.magang}</p>
              <p className="text-sm text-gray-600">Magang</p>
            </CardContent>
          </Card>
        </div>

        {/* Role Distribution Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <Card className="text-center hover:shadow-md transition-shadow bg-gradient-to-br from-blue-50 to-blue-100">
            <CardContent className="pt-6">
              <GraduationCap className="w-8 h-8 mx-auto mb-2 text-blue-600" />
              <p className="text-2xl font-bold text-blue-700">{stats.siswa}</p>
              <p className="text-sm text-gray-600">Siswa</p>
            </CardContent>
          </Card>
          <Card className="text-center hover:shadow-md transition-shadow bg-gradient-to-br from-green-50 to-green-100">
            <CardContent className="pt-6">
              <Users className="w-8 h-8 mx-auto mb-2 text-green-600" />
              <p className="text-2xl font-bold text-green-700">
                {stats.alumni}
              </p>
              <p className="text-sm text-gray-600">Alumni</p>
            </CardContent>
          </Card>
          <Card className="text-center hover:shadow-md transition-shadow bg-gradient-to-br from-purple-50 to-purple-100">
            <CardContent className="pt-6">
              <BookOpen className="w-8 h-8 mx-auto mb-2 text-purple-600" />
              <p className="text-2xl font-bold text-purple-700">{stats.guru}</p>
              <p className="text-sm text-gray-600">Guru</p>
            </CardContent>
          </Card>
          <Card className="text-center hover:shadow-md transition-shadow bg-gradient-to-br from-red-50 to-red-100">
            <CardContent className="pt-6">
              <Shield className="w-8 h-8 mx-auto mb-2 text-red-600" />
              <p className="text-2xl font-bold text-red-700">{stats.admin}</p>
              <p className="text-sm text-gray-600">Admin</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Filter Data</CardTitle>
            <CardDescription>Cari dan filter data pengguna</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <div>
                <Label>Cari Pengguna</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Cari nama, email, NISN..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9"
                    onKeyPress={(e) => e.key === "Enter" && fetchPengguna()}
                  />
                </div>
              </div>

              <div>
                <Label>Filter Role</Label>
                <Select
                  value={filterRole}
                  onValueChange={(value: string | null) =>
                    setFilterRole(value || "")
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Semua Role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">Semua Role</SelectItem>
                    <SelectItem value="admin">Admin</SelectItem>
                    <SelectItem value="siswa">Siswa</SelectItem>
                    <SelectItem value="alumni">Alumni</SelectItem>
                    <SelectItem value="guru">Guru</SelectItem>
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
                    <SelectItem value="SEKOLAH">Sekolah</SelectItem>
                    <SelectItem value="KULIAH">Kuliah</SelectItem>
                    <SelectItem value="BEKERJA">Bekerja</SelectItem>
                    <SelectItem value="MENGANGGUR">Menganggur</SelectItem>
                    <SelectItem value="MAGANG">Magang</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Filter Angkatan</Label>
                <Select
                  value={filterAngkatan}
                  onValueChange={(value: string | null) =>
                    setFilterAngkatan(value || "")
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Semua Angkatan" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">Semua Angkatan</SelectItem>
                    {angkatanRange.map((year) => (
                      <SelectItem key={year} value={year.toString()}>
                        Angkatan {year}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex gap-2 items-end">
                <Button onClick={fetchPengguna} className="flex-1">
                  <Filter className="w-4 h-4 mr-2" />
                  Terapkan
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabel Pengguna */}
        <Card>
          <CardHeader>
            <CardTitle>Daftar Pengguna</CardTitle>
            <CardDescription>
              Menampilkan {totalData} pengguna terdaftar dalam sistem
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
                <Button
                  variant="link"
                  onClick={() => {
                    resetForm();
                    setDialogMode("create");
                    setDialogOpen(true);
                  }}
                  className="mt-2"
                >
                  Tambah pengguna pertama
                </Button>
              </div>
            ) : (
              <>
                <div className="rounded-md border overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-gray-50">
                        <TableHead className="w-[280px]">Pengguna</TableHead>
                        <TableHead>Kontak</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Info Akademik</TableHead>
                        <TableHead className="text-right">Aksi</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {penggunaList.map((pengguna) => (
                        <TableRow
                          key={pengguna.id}
                          className="hover:bg-gray-50"
                        >
                          <TableCell>
                            <div className="flex items-center gap-3">
                              <Avatar className="h-10 w-10">
                                <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-500 text-white">
                                  {getInitials(pengguna.nama)}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <p className="font-semibold text-gray-900">
                                  {pengguna.nama}
                                </p>
                                <p className="text-xs text-gray-500">
                                  NISN: {pengguna.nisn}
                                </p>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="space-y-1">
                              <div className="flex items-center gap-1 text-sm">
                                <Mail className="w-3 h-3 text-gray-400" />
                                <span className="text-xs">
                                  {pengguna.email}
                                </span>
                              </div>
                              {pengguna.telepon && (
                                <div className="flex items-center gap-1 text-sm">
                                  <Phone className="w-3 h-3 text-gray-400" />
                                  <span className="text-xs">
                                    {pengguna.telepon}
                                  </span>
                                </div>
                              )}
                            </div>
                          </TableCell>
                          <TableCell>{getRoleBadge(pengguna.peran)}</TableCell>
                          <TableCell>
                            <div className="space-y-1">
                              {getStatusBadge(pengguna.status_saat_ini)}
                              <div className="text-xs">
                                {pengguna.is_active ? (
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
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="text-sm">
                              {pengguna.angkatan && (
                                <p className="font-medium">
                                  Angkatan {pengguna.angkatan}
                                </p>
                              )}
                              {pengguna.jurusan && (
                                <p className="text-xs text-gray-600 mt-1">
                                  {pengguna.jurusan}
                                </p>
                              )}
                            </div>
                          </TableCell>
                          <TableCell className="text-right">
                            <DropdownMenu>
                              <DropdownMenuTrigger>
                                <MoreVertical className="w-4 h-4" />
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem
                                  onClick={() => openViewDialog(pengguna)}
                                >
                                  <Eye className="w-4 h-4 mr-2" />
                                  Lihat Detail
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                  onClick={() => openEditDialog(pengguna)}
                                >
                                  <Edit className="w-4 h-4 mr-2" />
                                  Edit
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem
                                  onClick={() => {
                                    setDeletingId(pengguna.id);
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

      {/* Form Dialog - Sama seperti sebelumnya */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {dialogMode === "create" && "Tambah Pengguna Baru"}
              {dialogMode === "edit" && "Edit Data Pengguna"}
              {dialogMode === "view" && "Detail Pengguna"}
            </DialogTitle>
            <DialogDescription>
              {dialogMode === "create" &&
                "Isi form berikut untuk menambahkan pengguna baru"}
              {dialogMode === "edit" && "Edit data pengguna yang sudah ada"}
              {dialogMode === "view" && "Informasi lengkap data pengguna"}
            </DialogDescription>
          </DialogHeader>

          {dialogMode === "view" && selectedPengguna ? (
            <div className="space-y-6">
              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                <Avatar className="h-16 w-16">
                  <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-500 text-white text-xl">
                    {getInitials(selectedPengguna.nama)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="text-xl font-bold">{selectedPengguna.nama}</h3>
                  <p className="text-gray-500">NISN: {selectedPengguna.nisn}</p>
                  {getRoleBadge(selectedPengguna.peran)}
                </div>
              </div>

              <Tabs defaultValue="personal" className="mt-4">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="personal">Data Pribadi</TabsTrigger>
                  <TabsTrigger value="academic">Akademik</TabsTrigger>
                  <TabsTrigger value="contact">Kontak & Alamat</TabsTrigger>
                </TabsList>

                <TabsContent value="personal" className="space-y-4 mt-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-gray-500">Nama Lengkap</Label>
                      <p className="font-medium">{selectedPengguna.nama}</p>
                    </div>
                    <div>
                      <Label className="text-gray-500">NISN</Label>
                      <p className="font-medium">{selectedPengguna.nisn}</p>
                    </div>
                    <div>
                      <Label className="text-gray-500">Email</Label>
                      <p className="font-medium">{selectedPengguna.email}</p>
                    </div>
                    <div>
                      <Label className="text-gray-500">Tanggal Lahir</Label>
                      <p className="font-medium">
                        {formatDate(selectedPengguna.tanggal_lahir)}
                      </p>
                    </div>
                    <div>
                      <Label className="text-gray-500">Jenis Kelamin</Label>
                      <p className="font-medium">
                        {selectedPengguna.jenis_kelamin === "L"
                          ? "Laki-laki"
                          : selectedPengguna.jenis_kelamin === "P"
                            ? "Perempuan"
                            : "-"}
                      </p>
                    </div>
                    <div>
                      <Label className="text-gray-500">Bio</Label>
                      <p className="font-medium">
                        {selectedPengguna.bio || "-"}
                      </p>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="academic" className="space-y-4 mt-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-gray-500">Angkatan</Label>
                      <p className="font-medium">
                        {selectedPengguna.angkatan || "-"}
                      </p>
                    </div>
                    <div>
                      <Label className="text-gray-500">Jurusan</Label>
                      <p className="font-medium">
                        {selectedPengguna.jurusan || "-"}
                      </p>
                    </div>
                    <div>
                      <Label className="text-gray-500">Status Saat Ini</Label>
                      <div className="mt-1">
                        {getStatusBadge(selectedPengguna.status_saat_ini)}
                      </div>
                    </div>
                    <div>
                      <Label className="text-gray-500">Status Akun</Label>
                      <div className="mt-1">
                        {selectedPengguna.is_active ? (
                          <Badge className="bg-green-100 text-green-700">
                            Aktif
                          </Badge>
                        ) : (
                          <Badge className="bg-red-100 text-red-700">
                            Nonaktif
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="contact" className="space-y-4 mt-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-gray-500">Telepon</Label>
                      <p className="font-medium">
                        {selectedPengguna.telepon || "-"}
                      </p>
                    </div>
                    <div>
                      <Label className="text-gray-500">Alamat</Label>
                      <p className="font-medium">
                        {selectedPengguna.alamat || "-"}
                      </p>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>NISN *</Label>
                  <Input
                    value={formData.nisn}
                    onChange={(e) =>
                      setFormData({ ...formData, nisn: e.target.value })
                    }
                    required
                  />
                </div>
                <div>
                  <Label>Nama Lengkap *</Label>
                  <Input
                    value={formData.nama}
                    onChange={(e) =>
                      setFormData({ ...formData, nama: e.target.value })
                    }
                    required
                  />
                </div>
                <div>
                  <Label>Email *</Label>
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    required
                  />
                </div>
                <div>
                  <Label>
                    {dialogMode === "create"
                      ? "Password *"
                      : "Password (kosongkan jika tidak diubah)"}
                  </Label>
                  <Input
                    type="password"
                    value={formData.kata_sandi}
                    onChange={(e) =>
                      setFormData({ ...formData, kata_sandi: e.target.value })
                    }
                    required={dialogMode === "create"}
                  />
                </div>
                <div>
                  <Label>Peran *</Label>
                  <Select
                    value={formData.peran}
                    onValueChange={(value: string | null) =>
                      setFormData({
                        ...formData,
                        peran:
                          (value as "siswa" | "alumni" | "guru" | "admin") ||
                          "siswa",
                      })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="siswa">Siswa</SelectItem>
                      <SelectItem value="alumni">Alumni</SelectItem>
                      <SelectItem value="guru">Guru</SelectItem>
                      <SelectItem value="admin">Admin</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Jenis Kelamin</Label>
                  <Select
                    value={formData.jenis_kelamin}
                    onValueChange={(value: string | null) =>
                      setFormData({
                        ...formData,
                        jenis_kelamin: (value as "L" | "P" | "") || "",
                      })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="L">Laki-laki</SelectItem>
                      <SelectItem value="P">Perempuan</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Telepon</Label>
                  <Input
                    value={formData.telepon}
                    onChange={(e) =>
                      setFormData({ ...formData, telepon: e.target.value })
                    }
                  />
                </div>
                <div>
                  <Label>Tanggal Lahir</Label>
                  <Input
                    type="date"
                    value={formData.tanggal_lahir}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        tanggal_lahir: e.target.value,
                      })
                    }
                  />
                </div>
                <div>
                  <Label>Angkatan</Label>
                  <Select
                    value={formData.angkatan}
                    onValueChange={(value: string | null) =>
                      setFormData({ ...formData, angkatan: value || "" })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih Angkatan" />
                    </SelectTrigger>
                    <SelectContent>
                      {angkatanRange.map((year) => (
                        <SelectItem key={year} value={year.toString()}>
                          {year}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Jurusan</Label>
                  <Input
                    value={formData.jurusan}
                    onChange={(e) =>
                      setFormData({ ...formData, jurusan: e.target.value })
                    }
                    placeholder="Contoh: RPL, TKJ, AKL"
                  />
                </div>
                <div>
                  <Label>Status Saat Ini</Label>
                  <Select
                    value={formData.status_saat_ini}
                    onValueChange={(value: string | null) =>
                      setFormData({
                        ...formData,
                        status_saat_ini:
                          (value as
                            | "SEKOLAH"
                            | "KULIAH"
                            | "BEKERJA"
                            | "MENGANGGUR"
                            | "MAGANG") || "SEKOLAH",
                      })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="SEKOLAH">Sekolah</SelectItem>
                      <SelectItem value="KULIAH">Kuliah</SelectItem>
                      <SelectItem value="BEKERJA">Bekerja</SelectItem>
                      <SelectItem value="MENGANGGUR">Menganggur</SelectItem>
                      <SelectItem value="MAGANG">Magang</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Status Akun</Label>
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
              <div>
                <Label>Alamat</Label>
                <Textarea
                  value={formData.alamat}
                  onChange={(e) =>
                    setFormData({ ...formData, alamat: e.target.value })
                  }
                  rows={3}
                  placeholder="Masukkan alamat lengkap..."
                />
              </div>
              <div>
                <Label>Bio</Label>
                <Textarea
                  value={formData.bio}
                  onChange={(e) =>
                    setFormData({ ...formData, bio: e.target.value })
                  }
                  rows={3}
                  placeholder="Tuliskan bio singkat tentang pengguna..."
                />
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
              Apakah Anda yakin ingin menghapus pengguna ini? Tindakan ini tidak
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

// Import RefreshCw
import { RefreshCw } from "lucide-react";
