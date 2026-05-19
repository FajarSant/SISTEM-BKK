"use client";

import { useState, useEffect } from "react";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  GraduationCap,
  Briefcase,
  Key,
  UserCheck,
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
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Pengguna, PenggunaFormData } from "@/types/index";
import { ROLE_CONFIG, STATUS_CONFIG, JURUSAN_LIST, getAngkatanRange } from "@/lib/constants";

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
  const [activeTab, setActiveTab] = useState("personal");

  const angkatanRange = getAngkatanRange();

  useEffect(() => {
    if (initialData && mode === "edit") {
      setFormData({
        nisn: initialData.nisn,
        nama: initialData.nama,
        email: initialData.email,
        kata_sandi: "",
        peran: initialData.peran,
        telepon: initialData.telepon || "",
        alamat: initialData.alamat || "",
        bio: initialData.bio || "",
        tanggal_lahir: initialData.tanggal_lahir || "",
        jenis_kelamin: initialData.jenis_kelamin || "",
        angkatan: initialData.angkatan?.toString() || "",
        jurusan: initialData.jurusan || "",
        status_saat_ini: initialData.status_saat_ini,
        is_active: initialData.is_active,
      });
    }
  }, [initialData, mode]);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.nisn.trim()) {
      newErrors.nisn = "NISN wajib diisi";
    } else if (formData.nisn.length < 8 || formData.nisn.length > 20) {
      newErrors.nisn = "NISN harus terdiri dari 8-20 karakter";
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

  const updateField = (field: keyof PenggunaFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const getRoleIcon = () => {
    const config = ROLE_CONFIG[formData.peran];
    return config ? config.icon : null;
  };

  const RoleIcon = getRoleIcon();

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Header dengan Role Badge */}
      <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white">
            {RoleIcon ? <RoleIcon className="h-6 w-6" /> : <User className="h-6 w-6" />}
          </div>
          <div>
            <h3 className="font-semibold text-foreground">
              {mode === "create" ? "Form Pendaftaran Pengguna" : "Edit Data Pengguna"}
            </h3>
            <p className="text-sm text-muted-foreground">
              {mode === "create" ? "Isi data lengkap pengguna baru" : `Edit data ${initialData?.nama}`}
            </p>
          </div>
        </div>
        <Badge variant="outline" className="gap-1">
          <UserCheck className="h-3 w-3" />
          {mode === "create" ? "Baru" : "Update"}
        </Badge>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="personal" className="gap-2">
            <User className="h-4 w-4" />
            <span className="hidden sm:inline">Data Pribadi</span>
          </TabsTrigger>
          <TabsTrigger value="academic" className="gap-2">
            <GraduationCap className="h-4 w-4" />
            <span className="hidden sm:inline">Akademik</span>
          </TabsTrigger>
          <TabsTrigger value="contact" className="gap-2">
            <MapPin className="h-4 w-4" />
            <span className="hidden sm:inline">Kontak</span>
          </TabsTrigger>
          <TabsTrigger value="account" className="gap-2">
            <Key className="h-4 w-4" />
            <span className="hidden sm:inline">Akun</span>
          </TabsTrigger>
        </TabsList>

        {/* Tab 1: Data Pribadi */}
        <TabsContent value="personal" className="space-y-4 mt-6">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <User className="h-4 w-4 text-blue-600" />
                Informasi Pribadi
              </CardTitle>
              <CardDescription>Data dasar pengguna</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="nama" className="flex items-center gap-1">
                    Nama Lengkap <span className="text-red-500">*</span>
                  </Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="nama"
                      value={formData.nama}
                      onChange={(e) => updateField("nama", e.target.value)}
                      className={`pl-9 ${errors.nama ? "border-red-500" : ""}`}
                      placeholder="Masukkan nama lengkap"
                    />
                  </div>
                  {errors.nama && (
                    <p className="text-xs text-red-500 flex items-center gap-1">
                      <AlertCircle className="h-3 w-3" />
                      {errors.nama}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="nisn" className="flex items-center gap-1">
                    NISN <span className="text-red-500">*</span>
                  </Label>
                  <div className="relative">
                    <GraduationCap className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="nisn"
                      value={formData.nisn}
                      onChange={(e) => updateField("nisn", e.target.value)}
                      className={`pl-9 ${errors.nisn ? "border-red-500" : ""}`}
                      placeholder="Nomor Induk Siswa Nasional"
                    />
                  </div>
                  {errors.nisn && (
                    <p className="text-xs text-red-500 flex items-center gap-1">
                      <AlertCircle className="h-3 w-3" />
                      {errors.nisn}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => updateField("email", e.target.value)}
                      className={`pl-9 ${errors.email ? "border-red-500" : ""}`}
                      placeholder="email@example.com"
                    />
                  </div>
                  {errors.email && (
                    <p className="text-xs text-red-500 flex items-center gap-1">
                      <AlertCircle className="h-3 w-3" />
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="telepon">Nomor Telepon</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="telepon"
                      value={formData.telepon}
                      onChange={(e) => updateField("telepon", e.target.value)}
                      className="pl-9"
                      placeholder="08xxxxxxxxxx"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="tanggal_lahir">Tanggal Lahir</Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="tanggal_lahir"
                      type="date"
                      value={formData.tanggal_lahir}
                      onChange={(e) => updateField("tanggal_lahir", e.target.value)}
                      className="pl-9"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="jenis_kelamin">Jenis Kelamin</Label>
                  <Select
                    value={formData.jenis_kelamin}
                    onValueChange={(v) => updateField("jenis_kelamin", v)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih jenis kelamin" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="L">Laki-laki</SelectItem>
                      <SelectItem value="P">Perempuan</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="peran">Peran</Label>
                  <Select
                    value={formData.peran}
                    onValueChange={(v) => updateField("peran", v as any)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih peran" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="siswa">Siswa</SelectItem>
                      <SelectItem value="alumni">Alumni</SelectItem>
                      <SelectItem value="guru">Guru</SelectItem>
                      <SelectItem value="admin">Admin</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="bio">Bio</Label>
                <Textarea
                  id="bio"
                  value={formData.bio}
                  onChange={(e) => updateField("bio", e.target.value)}
                  rows={3}
                  placeholder="Tuliskan bio singkat tentang pengguna..."
                  className="resize-none"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tab 2: Akademik */}
        <TabsContent value="academic" className="space-y-4 mt-6">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <GraduationCap className="h-4 w-4 text-emerald-600" />
                Informasi Akademik
              </CardTitle>
              <CardDescription>Data pendidikan dan status terkini</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="angkatan">Angkatan</Label>
                  <Select
                    value={formData.angkatan}
                    onValueChange={(v) => updateField("angkatan", v)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih angkatan" />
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

                <div className="space-y-2">
                  <Label htmlFor="jurusan">Jurusan</Label>
                  <Select
                    value={formData.jurusan}
                    onValueChange={(v) => updateField("jurusan", v)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih jurusan" />
                    </SelectTrigger>
                    <SelectContent>
                      {JURUSAN_LIST.map((jurusan) => (
                        <SelectItem key={jurusan} value={jurusan}>
                          {jurusan}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="status_saat_ini">Status Saat Ini</Label>
                  <Select
                    value={formData.status_saat_ini}
                    onValueChange={(v) => updateField("status_saat_ini", v as any)}
                  >
                    <SelectTrigger>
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

              <Alert className="bg-blue-50 border-blue-200">
                <AlertCircle className="h-4 w-4 text-blue-600" />
                <AlertDescription className="text-blue-700 text-sm">
                  Status ini akan digunakan untuk penelusuran alumni dan rekomendasi lowongan yang sesuai.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tab 3: Kontak & Alamat */}
        <TabsContent value="contact" className="space-y-4 mt-6">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <MapPin className="h-4 w-4 text-purple-600" />
                Alamat & Kontak
              </CardTitle>
              <CardDescription>Informasi alamat dan kontak detail</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="alamat">Alamat Lengkap</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Textarea
                    id="alamat"
                    value={formData.alamat}
                    onChange={(e) => updateField("alamat", e.target.value)}
                    rows={4}
                    className="pl-9 resize-none"
                    placeholder="Jl. Contoh No. 123, RT 01/RW 02, Kelurahan, Kecamatan, Kota, Provinsi"
                  />
                </div>
              </div>

              <Separator />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="telepon_detail">Nomor Telepon</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="telepon_detail"
                      value={formData.telepon}
                      onChange={(e) => updateField("telepon", e.target.value)}
                      className="pl-9"
                      placeholder="08xxxxxxxxxx"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email_detail">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="email_detail"
                      value={formData.email}
                      onChange={(e) => updateField("email", e.target.value)}
                      className="pl-9"
                      placeholder="email@example.com"
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tab 4: Akun */}
        <TabsContent value="account" className="space-y-4 mt-6">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Key className="h-4 w-4 text-amber-600" />
                Keamanan Akun
              </CardTitle>
              <CardDescription>Pengaturan password dan status akun</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="kata_sandi">
                  {mode === "create" ? "Password" : "Password Baru (kosongkan jika tidak diubah)"}
                  {mode === "create" && <span className="text-red-500 ml-1">*</span>}
                </Label>
                <div className="relative">
                  <Key className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="kata_sandi"
                    type={showPassword ? "text" : "password"}
                    value={formData.kata_sandi}
                    onChange={(e) => updateField("kata_sandi", e.target.value)}
                    className={`pl-9 ${errors.kata_sandi ? "border-red-500" : ""}`}
                    placeholder={mode === "create" ? "Masukkan password" : "Masukkan password baru"}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {errors.kata_sandi && (
                  <p className="text-xs text-red-500 flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" />
                    {errors.kata_sandi}
                  </p>
                )}
                <p className="text-xs text-muted-foreground">
                  Password minimal 6 karakter, disarankan menggunakan kombinasi huruf dan angka.
                </p>
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="is_active">Status Akun</Label>
                  <p className="text-sm text-muted-foreground">
                    Nonaktifkan akun jika pengguna tidak lagi aktif
                  </p>
                </div>
                <Switch
                  id="is_active"
                  checked={formData.is_active}
                  onCheckedChange={(checked) => updateField("is_active", checked)}
                />
              </div>

              <Alert variant="destructive" className="bg-amber-50 border-amber-200">
                <AlertCircle className="h-4 w-4 text-amber-600" />
                <AlertDescription className="text-amber-700 text-sm">
                  Akun yang dinonaktifkan tidak dapat login dan tidak akan menerima notifikasi.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Form Actions */}
      <div className="flex justify-end gap-3 pt-4 border-t">
        <Button type="button" variant="outline" onClick={onCancel} disabled={loading}>
          Batal
        </Button>
        <Button type="submit" disabled={loading} className="min-w-[120px]">
          {loading ? (
            <div className="flex items-center gap-2">
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
              Menyimpan...
            </div>
          ) : mode === "create" ? (
            "Simpan Pengguna"
          ) : (
            "Update Pengguna"
          )}
        </Button>
      </div>
    </form>
  );
}