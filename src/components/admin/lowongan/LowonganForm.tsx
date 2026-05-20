"use client";

import { useState, useEffect } from "react";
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
import {
  Briefcase,
  MapPin,
  DollarSign,
  Calendar,
  FileText,
  ListChecks,
  AlertCircle,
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

const initialFormData: LowonganFormData = {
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

export function LowonganForm({
  initialData,
  mode,
  onSubmit,
  onCancel,
  loading = false,
}: LowonganFormProps) {
  const [formData, setFormData] = useState<LowonganFormData>(initialFormData);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (initialData && mode === "edit") {
      setFormData({
        judul: initialData.judul || "",
        deskripsi: initialData.deskripsi || "",
        persyaratan: initialData.persyaratan || "",
        lokasi: initialData.lokasi || "",
        gaji_minimal: initialData.gaji_minimal?.toString() || "",
        gaji_maksimal: initialData.gaji_maksimal?.toString() || "",
        tipe_pekerjaan: initialData.tipe_pekerjaan,
        tanggal_berakhir: initialData.tanggal_berakhir || "",
        is_active: initialData.is_active,
      });
    }
  }, [initialData, mode]);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!formData.judul.trim()) newErrors.judul = "Judul lowongan wajib diisi";
    if (!formData.deskripsi.trim())
      newErrors.deskripsi = "Deskripsi pekerjaan wajib diisi";
    if (!formData.lokasi.trim())
      newErrors.lokasi = "Lokasi pekerjaan wajib diisi";

    const gajiMin = formData.gaji_minimal
      ? parseInt(formData.gaji_minimal)
      : null;
    const gajiMax = formData.gaji_maksimal
      ? parseInt(formData.gaji_maksimal)
      : null;
    if (gajiMin && gajiMax && gajiMin > gajiMax)
      newErrors.gaji_minimal =
        "Gaji minimal tidak boleh lebih besar dari gaji maksimal";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    await onSubmit(formData);
  };

  const updateField = (field: keyof LowonganFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field])
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
  };

  const tipeOptions = [
    { value: "FULLTIME", label: "Full Time" },
    { value: "PARTTIME", label: "Part Time" },
    { value: "MAGANG", label: "Magang" },
    { value: "FREELANCE", label: "Freelance" },
    { value: "KONTRAK", label: "Kontrak" },
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg border">
        <div className="h-10 w-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white">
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
        <Badge variant="outline" className="text-xs">
          {mode === "create" ? "Baru" : "Update"}
        </Badge>
      </div>

      <Card className="shadow-sm">
        <CardHeader className="pb-2 px-4 pt-3">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <Briefcase className="h-4 w-4 text-blue-500" /> Informasi Dasar
          </CardTitle>
          <CardDescription className="text-xs">
            Data dasar lowongan pekerjaan
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 px-4 pb-4">
          <div className="space-y-2">
            <Label className="text-xs font-medium">
              Judul Lowongan <span className="text-red-500">*</span>
            </Label>
            <Input
              value={formData.judul}
              onChange={(e) => updateField("judul", e.target.value)}
              placeholder="Contoh: Frontend Developer"
              className={`text-sm h-9 ${errors.judul ? "border-red-500" : ""}`}
            />
            {errors.judul && (
              <p className="text-xs text-red-500 flex items-center gap-1">
                <AlertCircle className="h-3 w-3" />
                {errors.judul}
              </p>
            )}
          </div>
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
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label className="text-xs font-medium">
              Lokasi <span className="text-red-500">*</span>
            </Label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
              <Input
                value={formData.lokasi}
                onChange={(e) => updateField("lokasi", e.target.value)}
                placeholder="Contoh: Jakarta"
                className={`text-sm h-9 pl-9 ${errors.lokasi ? "border-red-500" : ""}`}
              />
            </div>
            {errors.lokasi && (
              <p className="text-xs text-red-500 flex items-center gap-1">
                <AlertCircle className="h-3 w-3" />
                {errors.lokasi}
              </p>
            )}
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-sm">
        <CardHeader className="pb-2 px-4 pt-3">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <FileText className="h-4 w-4 text-green-500" /> Deskripsi &
            Persyaratan
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 px-4 pb-4">
          <div className="space-y-2">
            <Label className="text-xs font-medium">
              Deskripsi Pekerjaan <span className="text-red-500">*</span>
            </Label>
            <Textarea
              value={formData.deskripsi}
              onChange={(e) => updateField("deskripsi", e.target.value)}
              rows={4}
              className={`text-sm resize-none ${errors.deskripsi ? "border-red-500" : ""}`}
              placeholder="Jelaskan tugas dan tanggung jawab pekerjaan..."
            />
            {errors.deskripsi && (
              <p className="text-xs text-red-500">
                <AlertCircle className="h-3 w-3 inline mr-1" />
                {errors.deskripsi}
              </p>
            )}
          </div>
          <div className="space-y-2">
            <Label className="text-xs font-medium">Persyaratan</Label>
            <Textarea
              value={formData.persyaratan}
              onChange={(e) => updateField("persyaratan", e.target.value)}
              rows={3}
              className="text-sm resize-none"
              placeholder="Sebutkan kualifikasi dan persyaratan..."
            />
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-sm">
        <CardHeader className="pb-2 px-4 pt-3">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <DollarSign className="h-4 w-4 text-amber-500" /> Gaji & Waktu
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 px-4 pb-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-xs font-medium">Gaji Minimal (IDR)</Label>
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
                  className="text-sm h-9 pl-9"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-medium">Gaji Maksimal (IDR)</Label>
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
                  className="text-sm h-9 pl-9"
                />
              </div>
            </div>
          </div>
          {errors.gaji_minimal && (
            <p className="text-xs text-red-500">{errors.gaji_minimal}</p>
          )}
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
          </div>
        </CardContent>
      </Card>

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
            <Switch
              checked={formData.is_active}
              onCheckedChange={(checked) => updateField("is_active", checked)}
            />
          </div>
          <Alert className="mt-4 bg-amber-50 border-amber-200">
            <AlertCircle className="h-4 w-4 text-amber-600" />
            <AlertDescription className="text-amber-700 text-xs">
              Lowongan yang dinonaktifkan tidak akan ditampilkan kepada pencari
              kerja
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>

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
          className="h-9 px-4 text-sm min-w-[100px] bg-gradient-to-r from-blue-600 to-blue-700"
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
    </form>
  );
}
