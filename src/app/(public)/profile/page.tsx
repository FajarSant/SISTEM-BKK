"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  User,
  Mail,
  Phone,
  MapPin,
  School,
  Calendar,
  BadgeCheck,
  Edit2,
  Save,
  X,
  Briefcase,
  BookOpen,
  Users,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import Swal from "sweetalert2";
import Navbar from "@/components/Navbar";

interface ProfileData {
  id: string;
  nisn: string;
  nama: string;
  email: string;
  peran: string;
  telepon: string | null;
  alamat: string | null;
  bio: string | null;
  tanggal_lahir: string | null;
  jenis_kelamin: "L" | "P" | null;
  angkatan: number | null;
  jurusan: string | null;
  status_saat_ini: string | null;
  is_active: boolean;
  dibuat_pada: string;
  diperbarui_pada: string;
}

export default function ProfilePage() {
  const router = useRouter();
  const scrollPositionRef = useRef<number>(0);
  const formRef = useRef<HTMLFormElement>(null);

  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<Partial<ProfileData>>({});
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadProfile();
  }, []);

  const saveScrollPosition = () => {
    scrollPositionRef.current = window.scrollY;
  };

  const restoreScrollPosition = () => {
    setTimeout(() => {
      window.scrollTo({
        top: scrollPositionRef.current,
        behavior: "instant",
      });
    }, 0);
  };

  const loadProfile = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/auth/me");
      const json = await res.json();

      console.log("Auth Me Response:", json);

      if (!json.success) {
        if (res.status === 401) {
          router.push("/login");
        }
        return;
      }

      // Data dari Auth Me ada di json.data.pengguna
      const userData = json.data?.pengguna;

      if (!userData) {
        throw new Error("Data pengguna tidak ditemukan");
      }

      console.log("User data extracted:", userData);

      setProfile(userData);
      setForm(userData);
    } catch (err) {
      console.error("Error loading profile:", err);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Gagal memuat data profile",
      });
    } finally {
      setLoading(false);
    }
  };

  const saveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const payload = {
        telepon: form.telepon,
        alamat: form.alamat,
        bio: form.bio,
        tanggal_lahir: form.tanggal_lahir,
        jenis_kelamin: form.jenis_kelamin,
        angkatan: form.angkatan,
        jurusan: form.jurusan,
        status_saat_ini: form.status_saat_ini,
      };

      console.log("Saving profile with payload:", payload);

      // Gunakan endpoint yang sama /api/auth/me untuk UPDATE
      const res = await fetch("/api/auth/me", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const json = await res.json();
      console.log("Save response:", json);

      if (json.success) {
        // Extract data dari response (json.data langsung berisi user data)
        const updatedData = json.data;

        if (updatedData) {
          setProfile((prev) =>
            prev ? { ...prev, ...updatedData } : updatedData,
          );
          setForm((prev) => (prev ? { ...prev, ...updatedData } : updatedData));
        }
        setEditing(false);

        Swal.fire({
          icon: "success",
          title: "Berhasil",
          text: "Profile berhasil diperbarui",
          timer: 1500,
          showConfirmButton: false,
        });
      } else {
        throw new Error(json.message || "Gagal update profile");
      }
    } catch (err) {
      console.error("Error saving profile:", err);
      Swal.fire({
        icon: "error",
        title: "Gagal",
        text:
          err instanceof Error
            ? err.message
            : "Tidak dapat memperbarui profile",
      });
    } finally {
      setSaving(false);
    }
  };

  const formatDate = (date?: string | null) => {
    if (!date) return "-";
    try {
      return new Date(date).toLocaleDateString("id-ID");
    } catch {
      return "-";
    }
  };

  const initials = (name?: string) =>
    name
      ?.split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2) || "U";

  const getRoleBadgeVariant = (role?: string) => {
    switch (role) {
      case "admin":
        return "destructive";
      case "guru":
        return "default";
      default:
        return "secondary";
    }
  };

  const handleSelectChange = (
    field: keyof ProfileData,
    value: string | number | null,
  ) => {
    saveScrollPosition();
    setForm({ ...form, [field]: value });
    restoreScrollPosition();
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
          <div className="max-w-6xl mx-auto space-y-6 animate-pulse">
            <div className="h-8 bg-slate-200 rounded-lg w-64" />
            <div className="h-32 bg-slate-200 rounded-xl" />
            <div className="grid md:grid-cols-2 gap-6">
              <div className="h-96 bg-slate-200 rounded-xl" />
              <div className="h-96 bg-slate-200 rounded-xl" />
            </div>
          </div>
        </div>
      </>
    );
  }

  if (error && !profile) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
          <div className="max-w-6xl mx-auto">
            <Card className="border-red-200 bg-red-50">
              <CardContent className="p-6 text-center">
                <h2 className="text-xl font-semibold text-red-700 mb-2">
                  Error
                </h2>
                <p className="text-red-600 mb-4">{error}</p>
                <Button onClick={() => loadProfile()}>Coba Lagi</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </>
    );
  }

  const inputClassName = `w-full ${!editing ? "bg-slate-50" : ""}`;
  const selectTriggerClassName = `h-10 w-full ${!editing ? "bg-slate-50" : ""}`;
  const textareaClassName = `min-h-[80px] ${!editing ? "bg-slate-50" : ""}`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
      <Navbar />
      <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
              Profile Saya
            </h1>
            <p className="text-slate-500 mt-1">
              Kelola informasi akun dan data pribadi Anda
            </p>
          </div>

          {!editing && profile && (
            <Button
              onClick={() => setEditing(true)}
              className="gap-2 shadow-sm hover:shadow transition-all"
            >
              <Edit2 className="w-4 h-4" />
              Edit Profile
            </Button>
          )}
        </div>

        {/* Profile Summary Card */}
        {profile && (
          <Card className="mb-8 border-0 shadow-lg bg-gradient-to-r from-slate-900 to-slate-800 text-white overflow-hidden">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
                <Avatar className="h-24 w-24 ring-4 ring-white/20">
                  <AvatarFallback className="bg-white/20 text-white text-2xl font-bold">
                    {initials(profile?.nama)}
                  </AvatarFallback>
                </Avatar>

                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <h2 className="text-2xl font-bold">{profile?.nama}</h2>
                    <Badge
                      variant={getRoleBadgeVariant(profile?.peran)}
                      className="capitalize"
                    >
                      {profile?.peran}
                    </Badge>
                    <Badge
                      variant={profile?.is_active ? "default" : "secondary"}
                      className="capitalize"
                    >
                      {profile?.is_active ? "Aktif" : "Nonaktif"}
                    </Badge>
                  </div>

                  <div className="flex flex-wrap gap-4 text-sm text-white/80">
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      {profile?.email}
                    </div>
                    <div className="flex items-center gap-2">
                      <BadgeCheck className="w-4 h-4" />
                      NISN: {profile?.nisn}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Form */}
        {profile && (
          <form onSubmit={saveProfile} ref={formRef}>
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Personal Information */}
              <Card className="border-0 shadow-lg">
                <CardHeader className="bg-slate-50/50 border-b">
                  <CardTitle className="flex items-center gap-2">
                    <User className="w-5 h-5 text-slate-600" />
                    Data Pribadi
                  </CardTitle>
                  <CardDescription>
                    Informasi kontak dan data diri
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-5 pt-6">
                  <div className="space-y-2">
                    <Label className="text-slate-700 font-semibold">
                      Email{" "}
                      <span className="text-slate-400 text-xs">
                        (tidak dapat diubah)
                      </span>
                    </Label>
                    <Input
                      value={profile?.email || ""}
                      disabled
                      className={inputClassName}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-slate-700 font-semibold">NISN</Label>
                    <Input
                      value={profile?.nisn || ""}
                      disabled
                      className={`${inputClassName} font-mono`}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-slate-700 font-semibold">
                      <Phone className="w-3 h-3 inline mr-1" />
                      Nomor Telepon
                    </Label>
                    <Input
                      placeholder="Contoh: 081234567890"
                      value={form.telepon || ""}
                      disabled={!editing}
                      onChange={(e) =>
                        setForm({ ...form, telepon: e.target.value })
                      }
                      className={inputClassName}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-slate-700 font-semibold">
                        <Calendar className="w-3 h-3 inline mr-1" />
                        Tanggal Lahir
                      </Label>
                      <Input
                        type="date"
                        value={form.tanggal_lahir || ""}
                        disabled={!editing}
                        onChange={(e) =>
                          setForm({ ...form, tanggal_lahir: e.target.value })
                        }
                        className={inputClassName}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-slate-700 font-semibold">
                        Jenis Kelamin
                      </Label>
                      <Select
                        disabled={!editing}
                        value={form.jenis_kelamin || ""}
                        onValueChange={(value) =>
                          handleSelectChange(
                            "jenis_kelamin",
                            value as "L" | "P",
                          )
                        }
                        onOpenChange={(open) => {
                          if (open) saveScrollPosition();
                          else restoreScrollPosition();
                        }}
                      >
                        <SelectTrigger className={selectTriggerClassName}>
                          <SelectValue placeholder="Pilih jenis kelamin" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="L">Laki-laki</SelectItem>
                          <SelectItem value="P">Perempuan</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-slate-700 font-semibold">
                      <MapPin className="w-3 h-3 inline mr-1" />
                      Alamat Lengkap
                    </Label>
                    <Textarea
                      placeholder="Masukkan alamat lengkap Anda"
                      value={form.alamat || ""}
                      disabled={!editing}
                      onChange={(e) =>
                        setForm({ ...form, alamat: e.target.value })
                      }
                      className={textareaClassName}
                      rows={3}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-slate-700 font-semibold">
                      Bio / Deskripsi
                    </Label>
                    <Textarea
                      placeholder="Ceritakan sedikit tentang diri Anda"
                      value={form.bio || ""}
                      disabled={!editing}
                      onChange={(e) =>
                        setForm({ ...form, bio: e.target.value })
                      }
                      className={textareaClassName}
                      rows={3}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Academic Information */}
              <Card className="border-0 shadow-lg">
                <CardHeader className="bg-slate-50/50 border-b">
                  <CardTitle className="flex items-center gap-2">
                    <School className="w-5 h-5 text-slate-600" />
                    Data Akademik
                  </CardTitle>
                  <CardDescription>
                    Informasi pendidikan dan status
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-5 pt-6">
                  <div className="space-y-2">
                    <Label className="text-slate-700 font-semibold">
                      <BookOpen className="w-3 h-3 inline mr-1" />
                      Jurusan
                    </Label>
                    <Select
                      disabled={!editing}
                      value={form.jurusan || ""}
                      onValueChange={(value) =>
                        handleSelectChange("jurusan", value)
                      }
                      onOpenChange={(open) => {
                        if (open) saveScrollPosition();
                        else restoreScrollPosition();
                      }}
                    >
                      <SelectTrigger className="h-10 w-full">
                        <SelectValue placeholder="Pilih jurusan" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Rekayasa Perangkat Lunak">
                          Rekayasa Perangkat Lunak
                        </SelectItem>
                        <SelectItem value="Teknik Komputer Jaringan">
                          Teknik Komputer Jaringan
                        </SelectItem>
                        <SelectItem value="Multimedia">Multimedia</SelectItem>
                        <SelectItem value="Akuntansi">Akuntansi</SelectItem>
                        <SelectItem value="Pemasaran">Pemasaran</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-slate-700 font-semibold">
                      <Users className="w-3 h-3 inline mr-1" />
                      Angkatan
                    </Label>
                    <Select
                      disabled={!editing}
                      value={form.angkatan ? form.angkatan.toString() : ""}
                      onValueChange={(value) =>
                        handleSelectChange(
                          "angkatan",
                          value ? parseInt(value) : null,
                        )
                      }
                      onOpenChange={(open) => {
                        if (open) saveScrollPosition();
                        else restoreScrollPosition();
                      }}
                    >
                      <SelectTrigger className="h-10 w-full">
                        <SelectValue placeholder="Pilih angkatan" />
                      </SelectTrigger>
                      <SelectContent>
                        {[2020, 2021, 2022, 2023, 2024, 2025].map((year) => (
                          <SelectItem key={year} value={year.toString()}>
                            {year}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-slate-700 font-semibold">
                      <Briefcase className="w-3 h-3 inline mr-1" />
                      Status Saat Ini
                    </Label>
                    <Select
                      disabled={!editing}
                      value={form.status_saat_ini || ""}
                      onValueChange={(value) =>
                        handleSelectChange("status_saat_ini", value)
                      }
                      onOpenChange={(open) => {
                        if (open) saveScrollPosition();
                        else restoreScrollPosition();
                      }}
                    >
                      <SelectTrigger className="h-10 w-full">
                        <SelectValue placeholder="Pilih status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Siswa Aktif">Siswa Aktif</SelectItem>
                        <SelectItem value="Lulus">Lulus</SelectItem>
                        <SelectItem value="Pindah">Pindah</SelectItem>
                        <SelectItem value="Mengundurkan Diri">
                          Mengundurkan Diri
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Separator className="my-4" />
                </CardContent>
              </Card>
            </div>

            {/* Action Buttons */}
            {editing && (
              <div className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg p-4 z-10 md:relative md:mt-6 md:p-0 md:bg-transparent md:border-0 md:shadow-none">
                <div className="max-w-6xl mx-auto flex justify-end gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setEditing(false);
                      setForm(profile || {});
                    }}
                    className="gap-2"
                  >
                    <X className="w-4 h-4" />
                    Batal
                  </Button>

                  <Button
                    type="submit"
                    disabled={saving}
                    className="gap-2 shadow-sm hover:shadow transition-all"
                  >
                    <Save className="w-4 h-4" />
                    {saving ? "Menyimpan..." : "Simpan Perubahan"}
                  </Button>
                </div>
              </div>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
