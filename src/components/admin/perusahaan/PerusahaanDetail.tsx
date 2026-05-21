"use client";

import { useState } from "react";
import {
  Building2,
  MapPin,
  Mail,
  Phone,
  Globe,
  FileText,
  Calendar,
  Briefcase,
  CheckCircle,
  XCircle,
  Edit,
  Trash2,
  Copy,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Separator } from "@/components/ui/separator";
import { Perusahaan } from "@/types/perusahaan";
import { toast } from "sonner";

interface PerusahaanDetailProps {
  perusahaan: Perusahaan;
  onEdit?: () => void;
  onDelete?: () => void;
}

const formatDate = (date: string | null) => {
  if (!date) return "-";
  return new Date(date).toLocaleDateString("id-ID", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

const getInitials = (name: string) => {
  return name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
};

export function PerusahaanDetail({
  perusahaan,
  onEdit,
  onDelete,
}: PerusahaanDetailProps) {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = async (text: string, label: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedField(label);
    toast.success(`${label} disalin ke clipboard`);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const InfoItem = ({ icon: Icon, label, value, copyable = false }: any) => (
    <div className="flex items-start gap-3 py-3 border-b border-gray-100 last:border-0">
      <div className="h-8 w-8 rounded-lg bg-gray-100 flex items-center justify-center shrink-0">
        <Icon className="h-4 w-4 text-gray-500" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-gray-500 font-medium">{label}</p>
        <div className="flex items-center gap-2 mt-0.5">
          <p className="text-sm text-gray-900 break-all">{value || "-"}</p>
          {copyable && value && value !== "-" && (
            <Tooltip>
              <TooltipTrigger>
                <div
                  onClick={() => handleCopy(value, label)}
                  className="p-1 hover:bg-gray-100 rounded transition-colors cursor-pointer"
                >
                  {copiedField === label ? (
                    <Check className="h-3 w-3 text-green-500" />
                  ) : (
                    <Copy className="h-3 w-3 text-gray-400" />
                  )}
                </div>
              </TooltipTrigger>
              <TooltipContent>Salin {label}</TooltipContent>
            </Tooltip>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <TooltipProvider>
      <div className="space-y-5 max-h-[75vh] overflow-y-auto pr-2">
        {/* Header */}
        <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 p-5 text-white">
          <div className="absolute top-0 right-0 -mr-12 -mt-12 h-32 w-32 rounded-full bg-white/10" />
          <div className="absolute bottom-0 left-0 -ml-12 -mb-12 h-24 w-24 rounded-full bg-white/10" />
          <div className="relative z-10">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <Avatar className="h-16 w-16 border-2 border-white/20">
                  <AvatarFallback className="bg-white/20 text-white text-xl font-semibold">
                    {getInitials(perusahaan.nama)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h2 className="text-xl font-bold">{perusahaan.nama}</h2>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge
                      variant="outline"
                      className="bg-white/20 text-white border-white/30 gap-1"
                    >
                      <Briefcase className="h-3 w-3" />
                      {perusahaan.total_lowongan || 0} Lowongan
                    </Badge>
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                {onEdit && (
                  <Tooltip>
                    <TooltipTrigger>
                      <div
                        className="bg-white/10 hover:bg-white/20 text-white"
                        onClick={onEdit}
                      >
                        <Edit className="h-4 w-4" />
                      </div>
                    </TooltipTrigger>
                    <TooltipContent>Edit Perusahaan</TooltipContent>
                  </Tooltip>
                )}
                {onDelete && (
                  <Tooltip>
                    <TooltipTrigger>
                      <div
                        className="bg-white/10 hover:bg-rose-500/50 text-white"
                        onClick={onDelete}
                      >
                        <Trash2 className="h-4 w-4" />
                      </div>
                    </TooltipTrigger>
                    <TooltipContent>Hapus Perusahaan</TooltipContent>
                  </Tooltip>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          <div className="bg-blue-50 rounded-lg p-3 text-center border border-blue-100">
            <Briefcase className="h-5 w-5 mx-auto mb-1 text-blue-600" />
            <p className="text-xs text-gray-500">Total Lowongan</p>
            <p className="text-sm font-semibold text-gray-900">
              {perusahaan.total_lowongan || 0}
            </p>
          </div>
          <div className="bg-emerald-50 rounded-lg p-3 text-center border border-emerald-100">
            <CheckCircle className="h-5 w-5 mx-auto mb-1 text-emerald-600" />
            <p className="text-xs text-gray-500">Lowongan Aktif</p>
            <p className="text-sm font-semibold text-gray-900">
              {perusahaan.lowongan?.filter((l) => l.is_active).length || 0}
            </p>
          </div>
          <div className="bg-purple-50 rounded-lg p-3 text-center border border-purple-100">
            <Calendar className="h-5 w-5 mx-auto mb-1 text-purple-600" />
            <p className="text-xs text-gray-500">Bergabung</p>
            <p className="text-sm font-semibold text-gray-900">
              {formatDate(perusahaan.dibuat_pada)}
            </p>
          </div>
        </div>

        {/* Informasi Lengkap */}
        <Card className="shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <Building2 className="h-4 w-4 text-blue-500" /> Informasi Lengkap
            </CardTitle>
            <CardDescription>Detail lengkap data perusahaan</CardDescription>
          </CardHeader>
          <CardContent className="space-y-0 divide-y">
            <InfoItem
              icon={Building2}
              label="Nama Perusahaan"
              value={perusahaan.nama}
              copyable
            />
            <InfoItem
              icon={Mail}
              label="Email"
              value={perusahaan.email}
              copyable
            />
            <InfoItem icon={Phone} label="Telepon" value={perusahaan.telepon} />
            <InfoItem icon={Globe} label="Website" value={perusahaan.website} />
            <InfoItem icon={MapPin} label="Alamat" value={perusahaan.alamat} />
            <InfoItem
              icon={FileText}
              label="Deskripsi"
              value={perusahaan.deskripsi}
            />
          </CardContent>
        </Card>

        {/* Daftar Lowongan */}
        {perusahaan.lowongan && perusahaan.lowongan.length > 0 && (
          <Card className="shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Briefcase className="h-4 w-4 text-emerald-500" /> Daftar
                Lowongan
              </CardTitle>
              <CardDescription>
                Lowongan yang dipublikasikan oleh perusahaan ini
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {perusahaan.lowongan.map((job) => (
                  <div
                    key={job.id}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                  >
                    <div>
                      <p className="font-medium text-gray-900">{job.judul}</p>
                      <div className="flex gap-2 mt-1">
                        <Badge variant="outline" className="text-xs">
                          {job.tipe_pekerjaan}
                        </Badge>
                        <span className="text-xs text-gray-500">
                          {job.lokasi}
                        </span>
                      </div>
                    </div>
                    <Badge
                      variant={job.is_active ? "default" : "secondary"}
                      className="text-xs"
                    >
                      {job.is_active ? "Aktif" : "Nonaktif"}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Informasi Sistem */}
        <Card className="shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <Calendar className="h-4 w-4 text-gray-500" /> Informasi Sistem
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-0 divide-y">
            <InfoItem
              icon={Calendar}
              label="Dibuat Pada"
              value={formatDate(perusahaan.dibuat_pada)}
            />
            <InfoItem
              icon={Calendar}
              label="Terakhir Diperbarui"
              value={formatDate(perusahaan.diperbarui_pada)}
            />
          </CardContent>
        </Card>
      </div>
    </TooltipProvider>
  );
}
