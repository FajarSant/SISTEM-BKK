"use client";

import { useState, useEffect, useCallback } from "react";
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
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Briefcase,
  MapPin,
  DollarSign,
  Calendar,
  FileText,
  ListChecks,
  AlertCircle,
  Building,
  CheckCircle,
  XCircle,
  HelpCircle,
} from "lucide-react";
import { Lowongan, LowonganFormData, TipePekerjaan } from "@/types/lowongan";
import { TIPE_PEKERJAAN_CONFIG } from "@/lib/constants";

interface LowonganFormProps {
  initialData?: Lowongan | null;
  mode: "create" | "edit";
  onSubmit: (data: Partial<LowonganFormData>) => Promise<void>;
  onCancel: () => void;
  loading?: boolean;
}

interface PerusahaanOption {
  id: string;
  nama: string;
}

const initialFormData: LowonganFormData = {
  perusahaan_id: "",
  judul: "",
  deskripsi: "",
  persyaratan: "",
  lokasi: "",
  gaji_minimal: "",
  gaji_maksimal: "",
  tipe_pekerjaan: "FULLTIME",
  tanggal_berakhir: "",
  is_active: true,
};

const tipeOptions = [
  {
    value: "FULLTIME",
    label: "Full Time",
    description: "Pekerjaan penuh waktu",
  },
  {
    value: "PARTTIME",
    label: "Part Time",
    description: "Pekerjaan paruh waktu",
  },
  {
    value: "MAGANG",
    label: "Magang",
    description: "Program magang untuk pengembangan karir",
  },
  {
    value: "FREELANCE",
    label: "Freelance",
    description: "Pekerjaan berbasis proyek",
  },
  {
    value: "KONTRAK",
    label: "Kontrak",
    description: "Pekerjaan dengan durasi tertentu",
  },
];

export function LowonganForm({
  initialData,
  mode,
  onSubmit,
  onCancel,
  loading = false,
}: LowonganFormProps) {
  const [formData, setFormData] = useState<LowonganFormData>(initialFormData);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [perusahaanList, setPerusahaanList] = useState<PerusahaanOption[]>([]);
  const [loadingPerusahaan, setLoadingPerusahaan] = useState(true);
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  // Fetch daftar perusahaan
  useEffect(() => {
    const fetchPerusahaan = async () => {
      try {
        const response = await fetch("/api/perusahaan?limit=100");
        const result = await response.json();
        if (result.success && result.data) {
          setPerusahaanList(
            result.data.map((p: any) => ({ id: p.id, nama: p.nama })),
          );
        }
      } catch (error) {
        console.error("Error fetching perusahaan:", error);
      } finally {
        setLoadingPerusahaan(false);
      }
    };
    fetchPerusahaan();
  }, []);

  // Set initial data for edit mode
  useEffect(() => {
    if (initialData && mode === "edit") {
      setFormData({
        perusahaan_id: initialData.perusahaan_id || "",
        judul: initialData.judul || "",
        deskripsi: initialData.deskripsi || "",
        persyaratan: initialData.persyaratan || "",
        lokasi: initialData.lokasi || "",
        gaji_minimal: initialData.gaji_minimal?.toString() || "",
        gaji_maksimal: initialData.gaji_maksimal?.toString() || "",
        tipe_pekerjaan: initialData.tipe_pekerjaan || "FULLTIME",
        tanggal_berakhir: initialData.tanggal_berakhir || "",
        is_active: initialData.is_active ?? true,
      });
    }
  }, [initialData, mode]);

  const validateForm = useCallback((): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.perusahaan_id) {
      newErrors.perusahaan_id = "Perusahaan wajib dipilih";
    }
    if (!formData.judul.trim()) {
      newErrors.judul = "Judul lowongan wajib diisi";
    } else if (formData.judul.length < 3) {
      newErrors.judul = "Judul lowongan minimal 3 karakter";
    }
    if (!formData.deskripsi.trim()) {
      newErrors.deskripsi = "Deskripsi pekerjaan wajib diisi";
    } else if (formData.deskripsi.length < 20) {
      newErrors.deskripsi = "Deskripsi pekerjaan minimal 20 karakter";
    }
    if (!formData.lokasi.trim()) {
      newErrors.lokasi = "Lokasi pekerjaan wajib diisi";
    }

    const gajiMin = formData.gaji_minimal
      ? parseInt(formData.gaji_minimal)
      : null;
    const gajiMax = formData.gaji_maksimal
      ? parseInt(formData.gaji_maksimal)
      : null;

    if (gajiMin && gajiMin < 0) {
      newErrors.gaji_minimal = "Gaji minimal tidak valid";
    }
    if (gajiMax && gajiMax < 0) {
      newErrors.gaji_maksimal = "Gaji maksimal tidak valid";
    }
    if (gajiMin && gajiMax && gajiMin > gajiMax) {
      newErrors.gaji_minimal =
        "Gaji minimal tidak boleh lebih besar dari gaji maksimal";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("🔍 FORM SUBMIT - formData:", formData);
    console.log("🔍 FORM SUBMIT - perusahaan_id:", formData.perusahaan_id);
    const allTouched = Object.keys(formData).reduce(
      (acc, key) => ({ ...acc, [key]: true }),
      {},
    );
    setTouched(allTouched);

    if (!validateForm()) return;
    await onSubmit(formData);
  };

  const updateField = (field: keyof LowonganFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const handleBlur = (field: keyof LowonganFormData) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    validateForm();
  };

  const currentTipeConfig = TIPE_PEKERJAAN_CONFIG[formData.tipe_pekerjaan];
  const selectedPerusahaan = perusahaanList.find(
    (p) => p.id === formData.perusahaan_id,
  );
  const isEditMode = mode === "edit" && initialData;
  const showForm = isEditMode || formData.perusahaan_id;

  const getFieldError = (field: keyof LowonganFormData) => {
    return touched[field] && errors[field] ? errors[field] : undefined;
  };

  // Loading state
  if (loadingPerusahaan && mode === "create") {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg border">
          <Skeleton className="h-10 w-10 rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-3 w-48" />
          </div>
          <Skeleton className="h-6 w-16" />
        </div>
        <Card>
          <CardHeader>
            <Skeleton className="h-5 w-40" />
            <Skeleton className="h-3 w-64" />
          </CardHeader>
          <CardContent>
            <Skeleton className="h-10 w-full mb-4" />
            <Skeleton className="h-10 w-full mb-4" />
            <Skeleton className="h-24 w-full" />
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-slate-50 to-white rounded-lg border">
        <div className="h-10 w-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white shadow-sm">
          <Briefcase className="h-5 w-5" />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-sm">
            {mode === "create" ? "Form Lowongan Baru" : "Edit Lowongan"}
          </h3>
          <p className="text-xs text-muted-foreground">
            {mode === "create"
              ? "Isi data lowongan pekerjaan baru"
              : `Edit data lowongan ${initialData?.judul}`}
          </p>
        </div>
        <Badge
          variant={mode === "create" ? "default" : "secondary"}
          className="text-xs"
        >
          {mode === "create" ? "Baru" : "Update"}
        </Badge>
      </div>

      {/* Pilih Perusahaan - Wajib untuk create mode */}
      {(mode === "create" || !initialData) && (
        <Card
          className={`shadow-sm transition-all duration-200 ${!formData.perusahaan_id ? "border-blue-400 bg-blue-50/30" : ""}`}
        >
          <CardHeader className="pb-2 px-4 pt-3">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <Building className="h-4 w-4 text-blue-500" />
              Pilih Perusahaan <span className="text-red-500">*</span>
            </CardTitle>
            <CardDescription className="text-xs">
              Pilih perusahaan yang akan memasang lowongan ini
            </CardDescription>
          </CardHeader>
          <CardContent className="px-4 pb-4">
            <div className="w-full">
              <Select
                value={formData.perusahaan_id}
                onValueChange={(v) => updateField("perusahaan_id", v)}
                disabled={loadingPerusahaan}
              >
                <SelectTrigger
                  className={`w-full text-sm h-9 transition-all ${
                    getFieldError("perusahaan_id")
                      ? "border-red-500 ring-red-500"
                      : ""
                  }`}
                  onBlur={() => handleBlur("perusahaan_id")}
                >
                  <SelectValue
                    placeholder={
                      loadingPerusahaan
                        ? "Memuat daftar perusahaan..."
                        : "Pilih Perusahaan"
                    }
                  />
                </SelectTrigger>

                <SelectContent className="w-full">
                  {perusahaanList.map((perusahaan) => (
                    <SelectItem key={perusahaan.id} value={perusahaan.id}>
                      {perusahaan.nama}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            {getFieldError("perusahaan_id") && (
              <p className="text-xs text-red-500 flex items-center gap-1 mt-1">
                <AlertCircle className="h-3 w-3" />
                {getFieldError("perusahaan_id")}
              </p>
            )}
            {!formData.perusahaan_id &&
              mode === "create" &&
              !getFieldError("perusahaan_id") && (
                <p className="text-xs text-blue-600 flex items-center gap-1 mt-2">
                  <HelpCircle className="h-3 w-3" />
                  Silakan pilih perusahaan terlebih dahulu untuk melanjutkan
                </p>
              )}
          </CardContent>
        </Card>
      )}

      {/* Informasi Lowongan */}
      {showForm ? (
        <>
          {/* Info Perusahaan yang dipilih */}
          {selectedPerusahaan && (
            <div className="flex items-center gap-2 p-2 bg-emerald-50 rounded-lg border border-emerald-200">
              <CheckCircle className="h-4 w-4 text-emerald-600" />
              <span className="text-sm text-emerald-700">
                {mode === "create"
                  ? "Mengisi lowongan untuk: "
                  : "Perusahaan: "}
                <strong>{selectedPerusahaan.nama}</strong>
              </span>
            </div>
          )}

          {/* Informasi Dasar */}
          <Card className="shadow-sm">
            <CardHeader className="pb-2 px-4 pt-3">
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                <Briefcase className="h-4 w-4 text-blue-500" />
                Informasi Dasar
              </CardTitle>
              <CardDescription className="text-xs">
                Data dasar lowongan pekerjaan
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 px-4 pb-4">
              {/* Judul Lowongan */}
              <div className="space-y-2">
                <Label className="text-xs font-medium">
                  Judul Lowongan <span className="text-red-500">*</span>
                </Label>
                <Input
                  value={formData.judul}
                  onChange={(e) => updateField("judul", e.target.value)}
                  onBlur={() => handleBlur("judul")}
                  placeholder="Contoh: Frontend Developer, IT Support, dll"
                  className={`text-sm h-9 transition-all ${getFieldError("judul") ? "border-red-500 focus-visible:ring-red-500" : ""}`}
                />
                {getFieldError("judul") && (
                  <p className="text-xs text-red-500 flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" />
                    {getFieldError("judul")}
                  </p>
                )}
              </div>

              {/* Tipe Pekerjaan */}
              <div className="space-y-2">
                <Label className="text-xs font-medium">
                  Tipe Pekerjaan <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.tipe_pekerjaan}
                  onValueChange={(v) =>
                    updateField("tipe_pekerjaan", v as TipePekerjaan)
                  }
                >
                  <SelectTrigger className="text-sm h-9">
                    <SelectValue placeholder="Pilih tipe pekerjaan" />
                  </SelectTrigger>
                  <SelectContent>
                    {tipeOptions.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        <div className="flex flex-col">
                          <span>{opt.label}</span>
                          <span className="text-xs text-muted-foreground">
                            {opt.description}
                          </span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {currentTipeConfig && (
                  <div className="flex items-center gap-2 mt-1">
                    <Badge
                      className={`${currentTipeConfig.color} text-white text-xs px-2 py-0.5`}
                    >
                      <currentTipeConfig.icon className="w-3 h-3 mr-1" />
                      {currentTipeConfig.label}
                    </Badge>
                  </div>
                )}
              </div>

              {/* Lokasi */}
              <div className="space-y-2">
                <Label className="text-xs font-medium">
                  Lokasi <span className="text-red-500">*</span>
                </Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                  <Input
                    value={formData.lokasi}
                    onChange={(e) => updateField("lokasi", e.target.value)}
                    onBlur={() => handleBlur("lokasi")}
                    placeholder="Contoh: Jakarta, Bandung, Surabaya, atau Remote"
                    className={`text-sm h-9 pl-9 transition-all ${getFieldError("lokasi") ? "border-red-500 focus-visible:ring-red-500" : ""}`}
                  />
                </div>
                {getFieldError("lokasi") && (
                  <p className="text-xs text-red-500 flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" />
                    {getFieldError("lokasi")}
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Deskripsi & Persyaratan */}
          <Card className="shadow-sm">
            <CardHeader className="pb-2 px-4 pt-3">
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                <FileText className="h-4 w-4 text-emerald-500" />
                Deskripsi & Persyaratan
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 px-4 pb-4">
              {/* Deskripsi */}
              <div className="space-y-2">
                <Label className="text-xs font-medium">
                  Deskripsi Pekerjaan <span className="text-red-500">*</span>
                </Label>
                <Textarea
                  value={formData.deskripsi}
                  onChange={(e) => updateField("deskripsi", e.target.value)}
                  onBlur={() => handleBlur("deskripsi")}
                  rows={5}
                  className={`text-sm resize-none transition-all ${getFieldError("deskripsi") ? "border-red-500 focus-visible:ring-red-500" : ""}`}
                  placeholder="Jelaskan tugas dan tanggung jawab pekerjaan..."
                />
                <p className="text-xs text-muted-foreground">
                  Minimal 20 karakter. Jelaskan secara detail tanggung jawab dan
                  tugas yang akan dikerjakan.
                </p>
                {getFieldError("deskripsi") && (
                  <p className="text-xs text-red-500 flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" />
                    {getFieldError("deskripsi")}
                  </p>
                )}
              </div>

              {/* Persyaratan */}
              <div className="space-y-2">
                <Label className="text-xs font-medium">Persyaratan</Label>
                <Textarea
                  value={formData.persyaratan}
                  onChange={(e) => updateField("persyaratan", e.target.value)}
                  rows={4}
                  className="text-sm resize-none"
                  placeholder="Sebutkan kualifikasi dan persyaratan yang diperlukan..."
                />
                <p className="text-xs text-muted-foreground">
                  Pisahkan setiap poin dengan baris baru untuk tampilan yang
                  lebih rapi.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Gaji & Waktu */}
          <Card className="shadow-sm">
            <CardHeader className="pb-2 px-4 pt-3">
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                <DollarSign className="h-4 w-4 text-amber-500" />
                Gaji & Waktu
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 px-4 pb-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Gaji Minimal */}
                <div className="space-y-2">
                  <Label className="text-xs font-medium">
                    Gaji Minimal (IDR)
                  </Label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                    <Input
                      type="text"
                      value={formData.gaji_minimal}
                      onChange={(e) =>
                        updateField(
                          "gaji_minimal",
                          e.target.value.replace(/\D/g, ""),
                        )
                      }
                      placeholder="3000000"
                      className={`text-sm h-9 pl-9 transition-all ${getFieldError("gaji_minimal") ? "border-red-500" : ""}`}
                    />
                  </div>
                </div>

                {/* Gaji Maksimal */}
                <div className="space-y-2">
                  <Label className="text-xs font-medium">
                    Gaji Maksimal (IDR)
                  </Label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                    <Input
                      type="text"
                      value={formData.gaji_maksimal}
                      onChange={(e) =>
                        updateField(
                          "gaji_maksimal",
                          e.target.value.replace(/\D/g, ""),
                        )
                      }
                      placeholder="5000000"
                      className={`text-sm h-9 pl-9 transition-all ${getFieldError("gaji_maksimal") ? "border-red-500" : ""}`}
                    />
                  </div>
                </div>
              </div>
              <p className="text-xs text-muted-foreground">
                Masukkan angka tanpa titik atau koma (contoh: 3000000). Biarkan
                kosong jika tidak ditentukan.
              </p>
              {getFieldError("gaji_minimal") && (
                <p className="text-xs text-red-500 flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" />
                  {getFieldError("gaji_minimal")}
                </p>
              )}

              {/* Tanggal Berakhir */}
              <div className="space-y-2">
                <Label className="text-xs font-medium">Tanggal Berakhir</Label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                  <Input
                    type="date"
                    value={formData.tanggal_berakhir}
                    onChange={(e) =>
                      updateField("tanggal_berakhir", e.target.value)
                    }
                    className="text-sm h-9 pl-9"
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  Kosongkan jika tidak ada batas waktu. Isi jika lowongan
                  memiliki tenggat waktu.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Status Lowongan */}
          <Card className="shadow-sm">
            <CardHeader className="pb-2 px-4 pt-3">
              <CardTitle className="text-sm font-semibold">
                Status Lowongan
              </CardTitle>
            </CardHeader>
            <CardContent className="px-4 pb-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-sm font-medium">Lowongan Aktif</Label>
                  <p className="text-xs text-muted-foreground">
                    Nonaktifkan jika lowongan sudah tidak tersedia
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {formData.is_active ? (
                    <CheckCircle className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <XCircle className="h-4 w-4 text-rose-500" />
                  )}
                  <Switch
                    checked={formData.is_active}
                    onCheckedChange={(checked) =>
                      updateField("is_active", checked)
                    }
                  />
                </div>
              </div>
              <Alert className="mt-4 bg-amber-50 border-amber-200">
                <AlertCircle className="h-4 w-4 text-amber-600" />
                <AlertDescription className="text-amber-700 text-xs">
                  Lowongan yang dinonaktifkan tidak akan ditampilkan kepada
                  pencari kerja.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-2">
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
              className="h-9 px-5 text-sm min-w-[120px] bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-sm"
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <div className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  <span>Menyimpan...</span>
                </div>
              ) : mode === "create" ? (
                "Simpan Lowongan"
              ) : (
                "Update Lowongan"
              )}
            </Button>
          </div>
        </>
      ) : (
        // Empty state untuk create mode
        mode === "create" && (
          <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed">
            <Building className="h-16 w-16 mx-auto mb-4 text-muted-foreground/40" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Belum Memilih Perusahaan
            </h3>
            <p className="text-sm text-muted-foreground mb-2">
              Silakan pilih perusahaan terlebih dahulu untuk mengisi data
              lowongan
            </p>
            <p className="text-xs text-muted-foreground">
              Data lowongan akan muncul setelah perusahaan dipilih
            </p>
          </div>
        )
      )}
    </form>
  );
}
