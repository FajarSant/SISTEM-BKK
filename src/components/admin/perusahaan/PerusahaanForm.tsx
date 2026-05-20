"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building2, Mail, Phone, MapPin, Globe, FileText, AlertCircle } from "lucide-react";
import { Perusahaan, PerusahaanFormData } from "@/types/perusahaan";

interface PerusahaanFormProps {
  initialData?: Perusahaan | null;
  mode: "create" | "edit";
  onSubmit: (data: Partial<PerusahaanFormData>) => Promise<void>;
  onCancel: () => void;
  loading?: boolean;
}

const initialFormData: PerusahaanFormData = {
  nama: "",
  logo: "",
  alamat: "",
  email: "",
  telepon: "",
  website: "",
  deskripsi: "",
};

export function PerusahaanForm({ initialData, mode, onSubmit, onCancel, loading = false }: PerusahaanFormProps) {
  const [formData, setFormData] = useState<PerusahaanFormData>(initialFormData);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (initialData && mode === "edit") {
      setFormData({
        nama: initialData.nama || "",
        logo: initialData.logo || "",
        alamat: initialData.alamat || "",
        email: initialData.email || "",
        telepon: initialData.telepon || "",
        website: initialData.website || "",
        deskripsi: initialData.deskripsi || "",
      });
    }
  }, [initialData, mode]);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!formData.nama.trim()) newErrors.nama = "Nama perusahaan wajib diisi";
    if (!formData.alamat.trim()) newErrors.alamat = "Alamat perusahaan wajib diisi";
    if (!formData.email.trim()) newErrors.email = "Email perusahaan wajib diisi";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "Format email tidak valid";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    await onSubmit(formData);
  };

  const updateField = (field: keyof PerusahaanFormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => { const newErrors = { ...prev }; delete newErrors[field]; return newErrors; });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg border">
        <div className="h-10 w-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white">
          <Building2 className="h-5 w-5" />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-sm">{mode === "create" ? "Form Perusahaan Baru" : "Edit Perusahaan"}</h3>
          <p className="text-xs text-muted-foreground">
            {mode === "create" ? "Isi data perusahaan baru" : `Edit data ${initialData?.nama}`}
          </p>
        </div>
        <Badge variant="outline" className="text-xs">{mode === "create" ? "Baru" : "Update"}</Badge>
      </div>

      <Card className="shadow-sm">
        <CardHeader className="pb-2 px-4 pt-3">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <Building2 className="h-4 w-4 text-blue-500" /> Informasi Perusahaan
          </CardTitle>
          <CardDescription className="text-xs">Data dasar perusahaan</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 px-4 pb-4">
          <div className="space-y-2">
            <Label className="text-xs font-medium">Nama Perusahaan <span className="text-red-500">*</span></Label>
            <Input value={formData.nama} onChange={(e) => updateField("nama", e.target.value)} placeholder="Contoh: PT Teknologi Nusantara" className={`text-sm h-9 ${errors.nama ? "border-red-500" : ""}`} />
            {errors.nama && <p className="text-xs text-red-500 flex items-center gap-1"><AlertCircle className="h-3 w-3" />{errors.nama}</p>}
          </div>

          <div className="space-y-2">
            <Label className="text-xs font-medium">Logo URL</Label>
            <Input value={formData.logo} onChange={(e) => updateField("logo", e.target.value)} placeholder="https://..." className="text-sm h-9" />
          </div>

          <div className="space-y-2">
            <Label className="text-xs font-medium">Alamat <span className="text-red-500">*</span></Label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
              <Input value={formData.alamat} onChange={(e) => updateField("alamat", e.target.value)} placeholder="Jl. Contoh No. 123, Kota" className={`text-sm h-9 pl-9 ${errors.alamat ? "border-red-500" : ""}`} />
            </div>
            {errors.alamat && <p className="text-xs text-red-500"><AlertCircle className="h-3 w-3 inline mr-1" />{errors.alamat}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-xs font-medium">Email <span className="text-red-500">*</span></Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                <Input type="email" value={formData.email} onChange={(e) => updateField("email", e.target.value)} placeholder="company@example.com" className={`text-sm h-9 pl-9 ${errors.email ? "border-red-500" : ""}`} />
              </div>
              {errors.email && <p className="text-xs text-red-500">{errors.email}</p>}
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-medium">Telepon</Label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                <Input value={formData.telepon} onChange={(e) => updateField("telepon", e.target.value)} placeholder="021-1234567" className="text-sm h-9 pl-9" />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-xs font-medium">Website</Label>
            <div className="relative">
              <Globe className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
              <Input value={formData.website} onChange={(e) => updateField("website", e.target.value)} placeholder="https://company.com" className="text-sm h-9 pl-9" />
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-xs font-medium">Deskripsi</Label>
            <Textarea value={formData.deskripsi} onChange={(e) => updateField("deskripsi", e.target.value)} rows={3} className="text-sm resize-none" placeholder="Deskripsi singkat tentang perusahaan..." />
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="outline" onClick={onCancel} disabled={loading} className="h-9 px-4 text-sm">Batal</Button>
        <Button type="submit" disabled={loading} className="h-9 px-4 text-sm min-w-[100px] bg-gradient-to-r from-blue-600 to-blue-700">
          {loading ? <div className="flex items-center gap-2"><div className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white border-t-transparent" /><span>Menyimpan...</span></div> : (mode === "create" ? "Simpan Perusahaan" : "Update Perusahaan")}
        </Button>
      </div>
    </form>
  );
}