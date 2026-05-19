"use client";

import { useState } from "react";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  GraduationCap,
  Briefcase,
  Building,
  CheckCircle,
  XCircle,
  Clock,
  Shield,
  BookOpen,
  Award,
  Home,
  Copy,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Pengguna } from "@/types/index";
import { ROLE_CONFIG, STATUS_CONFIG } from "@/lib/constants";
import { toast } from "sonner";

interface PenggunaDetailProps {
  pengguna: Pengguna;
}

export function PenggunaDetail({ pengguna }: PenggunaDetailProps) {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const roleConfig = ROLE_CONFIG[pengguna.peran];
  const statusConfig = STATUS_CONFIG[pengguna.status_saat_ini];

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

  const handleCopy = async (text: string, label: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedField(label);
    toast.success(`${label} disalin ke clipboard`);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <div className="space-y-4 max-h-[65vh] overflow-y-auto pr-2">
      {/* Header Profile - Ukuran lebih kecil */}
      <div className="flex items-center gap-4 p-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border">
        <Avatar className="h-14 w-14 border-2 border-white shadow-sm">
          <AvatarFallback className="bg-blue-500 text-white text-base font-semibold">
            {getInitials(pengguna.nama)}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-lg font-semibold text-gray-900">{pengguna.nama}</h2>
            {roleConfig && (
              <Badge variant="secondary" className="text-xs px-2 py-0">
                {roleConfig.label}
              </Badge>
            )}
            <Badge variant="outline" className="text-xs px-2 py-0 gap-1">
              {pengguna.is_active ? (
                <><CheckCircle className="h-3 w-3 text-green-500" /> Aktif</>
              ) : (
                <><XCircle className="h-3 w-3 text-red-500" /> Nonaktif</>
              )}
            </Badge>
          </div>
          <p className="text-xs text-gray-500 mt-1">NISN: {pengguna.nisn}</p>
        </div>
      </div>

      {/* Status Badge - Ukuran compact */}
      {statusConfig && (
        <div className="p-2.5 bg-gray-50 rounded-lg border">
          <div className="flex items-center gap-2">
            <statusConfig.icon className="h-3.5 w-3.5" />
            <span className="text-xs font-medium">Status: {statusConfig.label}</span>
          </div>
        </div>
      )}

      {/* Data Pribadi - Compact */}
      <Card className="shadow-sm">
        <CardHeader className="pb-2 pt-3 px-4">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <User className="h-4 w-4 text-blue-500" />
            Data Pribadi
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 pt-0">
          <div className="grid grid-cols-2 gap-2">
            <div className="col-span-2 sm:col-span-1">
              <p className="text-xs text-gray-500">Nama Lengkap</p>
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium">{pengguna.nama}</p>
                <button 
                  onClick={() => handleCopy(pengguna.nama, "Nama")} 
                  className="p-0.5 hover:bg-gray-100 rounded"
                >
                  {copiedField === "Nama" ? 
                    <Check className="h-3 w-3 text-green-500" /> : 
                    <Copy className="h-3 w-3 text-gray-400" />
                  }
                </button>
              </div>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="text-xs text-gray-500">NISN</p>
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium">{pengguna.nisn}</p>
                <button 
                  onClick={() => handleCopy(pengguna.nisn, "NISN")} 
                  className="p-0.5 hover:bg-gray-100 rounded"
                >
                  {copiedField === "NISN" ? 
                    <Check className="h-3 w-3 text-green-500" /> : 
                    <Copy className="h-3 w-3 text-gray-400" />
                  }
                </button>
              </div>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="text-xs text-gray-500">Email</p>
              <div className="flex items-center justify-between">
                <p className="text-sm break-all">{pengguna.email}</p>
                <button 
                  onClick={() => handleCopy(pengguna.email, "Email")} 
                  className="p-0.5 hover:bg-gray-100 rounded flex-shrink-0 ml-1"
                >
                  {copiedField === "Email" ? 
                    <Check className="h-3 w-3 text-green-500" /> : 
                    <Copy className="h-3 w-3 text-gray-400" />
                  }
                </button>
              </div>
            </div>
            <div>
              <p className="text-xs text-gray-500">Telepon</p>
              <p className="text-sm">{pengguna.telepon || "-"}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Jenis Kelamin</p>
              <p className="text-sm">
                {pengguna.jenis_kelamin === "L" ? "Laki-laki" : 
                 pengguna.jenis_kelamin === "P" ? "Perempuan" : "-"}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Tanggal Lahir</p>
              <p className="text-sm">{formatDate(pengguna.tanggal_lahir)}</p>
            </div>
          </div>
          {pengguna.bio && (
            <div className="mt-2 pt-2 border-t">
              <p className="text-xs text-gray-500">Bio</p>
              <p className="text-sm text-gray-700 mt-0.5">{pengguna.bio}</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Akademik - Compact */}
      <Card className="shadow-sm">
        <CardHeader className="pb-2 pt-3 px-4">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <GraduationCap className="h-4 w-4 text-green-500" />
            Akademik
          </CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-3 pt-0">
          <div>
            <p className="text-xs text-gray-500">Angkatan</p>
            <p className="text-sm font-medium">{pengguna.angkatan || "-"}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Jurusan</p>
            <p className="text-sm">{pengguna.jurusan || "-"}</p>
          </div>
        </CardContent>
      </Card>

      {/* Alamat - Compact */}
      {pengguna.alamat && (
        <Card className="shadow-sm">
          <CardHeader className="pb-2 pt-3 px-4">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <Home className="h-4 w-4 text-amber-500" />
              Alamat
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="flex items-start gap-2">
              <MapPin className="h-3.5 w-3.5 text-gray-400 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-gray-700 leading-relaxed">{pengguna.alamat}</p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Informasi Sistem - Compact */}
      <Card className="shadow-sm">
        <CardHeader className="pb-2 pt-3 px-4">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <Clock className="h-4 w-4 text-gray-500" />
            Informasi Sistem
          </CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-3 pt-0">
          <div>
            <p className="text-xs text-gray-500">Bergabung Sejak</p>
            <p className="text-sm">{formatDate(pengguna.dibuat_pada)}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Terakhir Diperbarui</p>
            <p className="text-sm">{formatDate(pengguna.diperbarui_pada)}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}