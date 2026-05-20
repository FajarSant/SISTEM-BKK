"use client";

import { useState, useEffect, ChangeEvent } from "react";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  GraduationCap,
  Key,
  AlertCircle,
  Eye,
  EyeOff,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Pengguna, PenggunaFormData } from "@/types/index";
import { JURUSAN_LIST, getAngkatanRange } from "@/lib/constants";

// Type definitions
type UserRole = "siswa" | "alumni" | "admin";
type UserStatus = "SEKOLAH" | "KULIAH" | "BEKERJA" | "MENGANGGUR" | "MAGANG";
type Gender = "L" | "P";

interface PenggunaFormProps {
  initialData?: Pengguna | null;
  mode: "create" | "edit";
  onSubmit: (data: Partial<PenggunaFormData>) => Promise<void>;
  onCancel: () => void;
}

const initialFormData: PenggunaFormData = {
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
};

export function PenggunaForm({ initialData, mode, onSubmit, onCancel }: PenggunaFormProps) {
  const [formData, setFormData] = useState<PenggunaFormData>(initialFormData);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showPassword, setShowPassword] = useState(false);

  const angkatanRange = getAngkatanRange();

  useEffect(() => {
    if (initialData && mode === "edit") {
      setFormData({
        nisn: initialData.nisn,
        nama: initialData.nama,
        email: initialData.email,
        kata_sandi: "",
        peran: initialData.peran as UserRole,
        telepon: initialData.telepon || "",
        alamat: initialData.alamat || "",
        bio: initialData.bio || "",
        tanggal_lahir: initialData.tanggal_lahir || "",
        jenis_kelamin: initialData.jenis_kelamin || "",
        angkatan: initialData.angkatan?.toString() || "",
        jurusan: initialData.jurusan || "",
        status_saat_ini: initialData.status_saat_ini as UserStatus,
        is_active: initialData.is_active,
      });
    }
  }, [initialData, mode]);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.nisn.trim()) {
      newErrors.nisn = "NISN wajib diisi";
    } else if (formData.nisn.length < 8 || formData.nisn.length > 20) {
      newErrors.nisn = "NISN harus 8-20 karakter";
    }

    if (!formData.nama.trim()) {
      newErrors.nama = "Nama lengkap wajib diisi";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email wajib diisi";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Format email tidak valid";
    }

    if (mode === "create" && !formData.kata_sandi) {
      newErrors.kata_sandi = "Password wajib diisi";
    } else if (formData.kata_sandi && formData.kata_sandi.length < 6) {
      newErrors.kata_sandi = "Password minimal 6 karakter";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    setLoading(true);
    try {
      await onSubmit(formData);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field: keyof PenggunaFormData) => (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const handleTextareaChange = (field: keyof PenggunaFormData) => (e: ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  // Fix: Handle null value from Select component
  const handleSelectChange = (field: keyof PenggunaFormData) => (value: string | null) => {
    setFormData(prev => ({ ...prev, [field]: value || "" }));
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const handleSwitchChange = (checked: boolean) => {
    setFormData(prev => ({ ...prev, is_active: checked }));
  };

  // Ukuran seragam
  const inputClassName = "h-9 text-sm w-full";
  const iconClassName = "h-3.5 w-3.5 text-muted-foreground";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Header */}
      <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg border">
        <div className="h-10 w-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white">
          <User className="h-5 w-5" />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-sm">
            {mode === "create" ? "Form Pengguna Baru" : "Edit Pengguna"}
          </h3>
          <p className="text-xs text-muted-foreground">
            {mode === "create" ? "Isi data pengguna baru" : `Edit data ${initialData?.nama}`}
          </p>
        </div>
        <Badge variant="outline" className="text-xs">
          {mode === "create" ? "Baru" : "Update"}
        </Badge>
      </div>

      {/* Informasi Akun */}
      <Card className="shadow-sm">
        <CardHeader className="pb-2 px-4 pt-3">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <Key className="h-4 w-4 text-amber-500" />
            Informasi Akun
          </CardTitle>
          <CardDescription className="text-xs">Data login pengguna</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3 px-4 pb-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {/* NISN */}
            <div className="space-y-1.5">
              <Label htmlFor="nisn" className="text-xs font-medium">
                NISN <span className="text-red-500">*</span>
              </Label>
              <div className="relative">
                <GraduationCap className={`absolute left-3 top-1/2 -translate-y-1/2 ${iconClassName}`} />
                <Input
                  id="nisn"
                  value={formData.nisn}
                  onChange={handleInputChange("nisn")}
                  placeholder="Nomor Induk Siswa Nasional"
                  className={`${inputClassName} pl-9 ${errors.nisn ? "border-red-500 focus-visible:ring-red-500" : ""}`}
                />
              </div>
              {errors.nisn && (
                <p className="text-xs text-red-500 flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" />
                  {errors.nisn}
                </p>
              )}
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <Label htmlFor="email" className="text-xs font-medium">
                Email <span className="text-red-500">*</span>
              </Label>
              <div className="relative">
                <Mail className={`absolute left-3 top-1/2 -translate-y-1/2 ${iconClassName}`} />
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange("email")}
                  placeholder="email@example.com"
                  className={`${inputClassName} pl-9 ${errors.email ? "border-red-500 focus-visible:ring-red-500" : ""}`}
                />
              </div>
              {errors.email && (
                <p className="text-xs text-red-500 flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" />
                  {errors.email}
                </p>
              )}
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <Label className="text-xs font-medium">
                {mode === "create" ? "Password" : "Password Baru"} 
                {mode === "create" && <span className="text-red-500">*</span>}
              </Label>
              <div className="relative">
                <Key className={`absolute left-3 top-1/2 -translate-y-1/2 ${iconClassName}`} />
                <Input
                  type={showPassword ? "text" : "password"}
                  value={formData.kata_sandi}
                  onChange={handleInputChange("kata_sandi")}
                  placeholder={mode === "create" ? "Masukkan password" : "Kosongkan jika tidak diubah"}
                  className={`${inputClassName} pl-9 ${errors.kata_sandi ? "border-red-500 focus-visible:ring-red-500" : ""}`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                >
                  {showPassword ? (
                    <EyeOff className={iconClassName} />
                  ) : (
                    <Eye className={iconClassName} />
                  )}
                </button>
              </div>
              {errors.kata_sandi && (
                <p className="text-xs text-red-500 flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" />
                  {errors.kata_sandi}
                </p>
              )}
            </div>

            {/* Peran */}
            <div className="space-y-1.5">
              <Label className="text-xs font-medium">Peran</Label>
              <Select value={formData.peran} onValueChange={handleSelectChange("peran")}>
                <SelectTrigger className={inputClassName}>
                  <SelectValue placeholder="Pilih peran" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="siswa">Siswa</SelectItem>
                  <SelectItem value="alumni">Alumni</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Data Pribadi */}
      <Card className="shadow-sm">
        <CardHeader className="pb-2 px-4 pt-3">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <User className="h-4 w-4 text-blue-500" />
            Data Pribadi
          </CardTitle>
          <CardDescription className="text-xs">Informasi personal pengguna</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3 px-4 pb-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {/* Nama Lengkap */}
            <div className="space-y-1.5">
              <Label htmlFor="nama" className="text-xs font-medium">
                Nama Lengkap <span className="text-red-500">*</span>
              </Label>
              <div className="relative">
                <User className={`absolute left-3 top-1/2 -translate-y-1/2 ${iconClassName}`} />
                <Input
                  id="nama"
                  value={formData.nama}
                  onChange={handleInputChange("nama")}
                  placeholder="Nama lengkap"
                  className={`${inputClassName} pl-9 ${errors.nama ? "border-red-500 focus-visible:ring-red-500" : ""}`}
                />
              </div>
              {errors.nama && (
                <p className="text-xs text-red-500 flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" />
                  {errors.nama}
                </p>
              )}
            </div>

            {/* Telepon */}
            <div className="space-y-1.5">
              <Label htmlFor="telepon" className="text-xs font-medium">Nomor Telepon</Label>
              <div className="relative">
                <Phone className={`absolute left-3 top-1/2 -translate-y-1/2 ${iconClassName}`} />
                <Input
                  id="telepon"
                  value={formData.telepon}
                  onChange={handleInputChange("telepon")}
                  placeholder="08xxxxxxxxxx"
                  className={`${inputClassName} pl-9`}
                />
              </div>
            </div>

            {/* Jenis Kelamin */}
            <div className="space-y-1.5">
              <Label className="text-xs font-medium">Jenis Kelamin</Label>
              <Select value={formData.jenis_kelamin} onValueChange={handleSelectChange("jenis_kelamin")}>
                <SelectTrigger className={inputClassName}>
                  <SelectValue placeholder="Pilih jenis kelamin" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="L">Laki-laki</SelectItem>
                  <SelectItem value="P">Perempuan</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Tanggal Lahir */}
            <div className="space-y-1.5">
              <Label htmlFor="tanggal_lahir" className="text-xs font-medium">Tanggal Lahir</Label>
              <div className="relative">
                <Calendar className={`absolute left-3 top-1/2 -translate-y-1/2 ${iconClassName}`} />
                <Input
                  id="tanggal_lahir"
                  type="date"
                  value={formData.tanggal_lahir}
                  onChange={handleInputChange("tanggal_lahir")}
                  className={`${inputClassName} pl-9`}
                />
              </div>
            </div>
          </div>

          {/* Bio */}
          <div className="space-y-1.5">
            <Label className="text-xs font-medium">Bio</Label>
            <Textarea
              value={formData.bio}
              onChange={handleTextareaChange("bio")}
              rows={2}
              className="text-sm resize-none w-full"
              placeholder="Bio singkat tentang pengguna..."
            />
          </div>
        </CardContent>
      </Card>

      {/* Pendidikan */}
      <Card className="shadow-sm">
        <CardHeader className="pb-2 px-4 pt-3">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <GraduationCap className="h-4 w-4 text-green-500" />
            Pendidikan
          </CardTitle>
          <CardDescription className="text-xs">Informasi akademik</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3 px-4 pb-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {/* Angkatan */}
            <div className="space-y-1.5">
              <Label className="text-xs font-medium">Angkatan</Label>
              <Select value={formData.angkatan} onValueChange={handleSelectChange("angkatan")}>
                <SelectTrigger className={inputClassName}>
                  <SelectValue placeholder="Pilih angkatan" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">Pilih angkatan</SelectItem>
                  {angkatanRange.map((year) => (
                    <SelectItem key={year} value={year.toString()}>{year}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Jurusan */}
            <div className="space-y-1.5">
              <Label className="text-xs font-medium">Jurusan</Label>
              <Select value={formData.jurusan} onValueChange={handleSelectChange("jurusan")}>
                <SelectTrigger className={inputClassName}>
                  <SelectValue placeholder="Pilih jurusan" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">Pilih jurusan</SelectItem>
                  {JURUSAN_LIST.map((jurusan) => (
                    <SelectItem key={jurusan} value={jurusan}>{jurusan}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Status Saat Ini */}
            <div className="space-y-1.5">
              <Label className="text-xs font-medium">Status Saat Ini</Label>
              <Select value={formData.status_saat_ini} onValueChange={handleSelectChange("status_saat_ini")}>
                <SelectTrigger className={inputClassName}>
                  <SelectValue placeholder="Pilih status" />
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
          </div>
        </CardContent>
      </Card>

      {/* Alamat */}
      <Card className="shadow-sm">
        <CardHeader className="pb-2 px-4 pt-3">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <MapPin className="h-4 w-4 text-purple-500" />
            Alamat
          </CardTitle>
        </CardHeader>
        <CardContent className="px-4 pb-4">
          <Textarea
            value={formData.alamat}
            onChange={handleTextareaChange("alamat")}
            rows={3}
            className="text-sm resize-none w-full"
            placeholder="Alamat lengkap (Jl. Contoh No. 123, RT/RW, Kelurahan, Kecamatan, Kota, Provinsi)"
          />
        </CardContent>
      </Card>

      {/* Status Akun */}
      <Card className="shadow-sm">
        <CardHeader className="pb-2 px-4 pt-3">
          <CardTitle className="text-sm font-semibold">Status Akun</CardTitle>
        </CardHeader>
        <CardContent className="px-4 pb-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label className="text-sm font-medium">Akun Aktif</Label>
              <p className="text-xs text-muted-foreground">
                Nonaktifkan jika pengguna tidak lagi aktif dalam sistem
              </p>
            </div>
            <Switch
              checked={formData.is_active}
              onCheckedChange={handleSwitchChange}
            />
          </div>
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex justify-end gap-2 pt-2">
        <Button 
          type="button" 
          variant="outline" 
          onClick={onCancel} 
          disabled={loading}
          className="h-9 px-4 text-sm"
        >
          Batal
        </Button>
        <Button 
          type="submit" 
          disabled={loading}
          className="h-9 px-4 text-sm min-w-[100px]"
        >
          {loading ? (
            <div className="flex items-center gap-2">
              <div className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white border-t-transparent" />
              <span>Menyimpan...</span>
            </div>
          ) : (
            mode === "create" ? "Simpan" : "Update"
          )}
        </Button>
      </div>
    </form>
  );
}