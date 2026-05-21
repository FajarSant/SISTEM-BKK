"use client";

import { useState } from "react";
import {
  Briefcase,
  MapPin,
  DollarSign,
  Calendar,
  Building,
  Clock,
  Users,
  TrendingUp,
  FileText,
  ListChecks,
  CheckCircle,
  XCircle,
  Copy,
  Check,
  CalendarDays,
  Timer,
  Edit,
  Trash2,
  Share2,
  Link as LinkIcon,
  Printer,
  Star,
  Award,
  Shield,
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
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Lowongan } from "@/types/lowongan";
import { TIPE_PEKERJAAN_CONFIG } from "@/lib/constants";
import { toast } from "sonner";

const FacebookIcon = () => (
  <svg
    className="h-5 w-5 text-blue-600"
    fill="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      fillRule="evenodd"
      d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
      clipRule="evenodd"
    />
  </svg>
);
const TwitterIcon = () => (
  <svg className="h-5 w-5 text-sky-500" fill="currentColor" viewBox="0 0 24 24">
    <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
  </svg>
);
const LinkedinIcon = () => (
  <svg
    className="h-5 w-5 text-blue-700"
    fill="currentColor"
    viewBox="0 0 24 24"
  >
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451c.979 0 1.771-.773 1.771-1.729V1.729C24 .774 23.222 0 22.225 0z" />
  </svg>
);
const WhatsAppIcon = () => (
  <svg
    className="h-5 w-5 text-green-500"
    fill="currentColor"
    viewBox="0 0 24 24"
  >
    <path d="M12.031 1.999c-5.517 0-9.999 4.483-9.999 10 0 1.785.464 3.5 1.324 5.019l-1.323 4.836 4.95-1.293c1.452.878 3.124 1.382 4.998 1.382 5.518 0 10-4.482 10-10s-4.482-10-10-10zm0 18c-1.649 0-3.19-.446-4.514-1.214l-.324-.188-2.934.766.78-2.84-.209-.334c-.925-1.367-1.423-2.96-1.423-4.6 0-4.535 3.688-8.224 8.224-8.224s8.224 3.688 8.224 8.224-3.688 8.224-8.224 8.224zm4.565-5.763c-.217.609-1.277 1.182-1.75 1.224-.465.042-.965.024-1.555-.113-.389-.09-.899-.264-1.553-.923-.999-.971-2.022-2.648-2.367-3.445-.241-.569-.521-1.437-.521-2.197 0-.645.209-1.23.902-1.527.244-.105.502-.14.725-.14.196 0 .395.003.579.014.179.013.399-.063.58.379.228.589.693 1.743.756 1.88.098.214.034.398-.103.613-.159.247-.355.483-.532.672-.167.176-.349.358-.145.602.187.225.676 1.104 1.353 1.679.787.665 1.444.887 1.704.986.185.07.36.06.487-.046.188-.155.563-.661.752-1.002.154-.27.414-.251.656-.138.502.242 1.208.679 1.424.867.217.188.361.377.503.799.09.255-.09 1.045-.307 1.654z" />
  </svg>
);

interface LowonganDetailProps {
  lowongan: Lowongan;
  onEdit?: () => void;
  onDelete?: () => void;
}

const formatCurrency = (value: number | null) => {
  if (!value) return "Dapat dinegosiasikan";
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

const formatDate = (date: string | null) => {
  if (!date) return "-";
  return new Date(date).toLocaleDateString("id-ID", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

const getDaysRemaining = (endDate: string | null) => {
  if (!endDate) return null;
  const diffDays = Math.ceil(
    (new Date(endDate).getTime() - new Date().getTime()) /
      (1000 * 60 * 60 * 24),
  );
  if (diffDays < 0) return { days: 0, expired: true };
  return { days: diffDays, expired: false };
};

export function LowonganDetail({
  lowongan,
  onEdit,
  onDelete,
}: LowonganDetailProps) {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [shareDialogOpen, setShareDialogOpen] = useState(false);
  const tipeConfig = TIPE_PEKERJAAN_CONFIG[lowongan.tipe_pekerjaan];
  const daysRemaining = getDaysRemaining(lowongan.tanggal_berakhir);
  const isExpiringSoon =
    daysRemaining &&
    daysRemaining.days <= 7 &&
    daysRemaining.days > 0 &&
    !daysRemaining.expired;
  const shareUrl = typeof window !== "undefined" ? window.location.href : "";
  const shareText = `Lowongan: ${lowongan.judul} di ${lowongan.perusahaan?.nama || "Perusahaan"}`;
  const shareLinks = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
    twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
    whatsapp: `https://wa.me/?text=${encodeURIComponent(shareText + " " + shareUrl)}`,
  };

  const handleCopy = async (text: string, label: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedField(label);
    toast.success(`${label} disalin ke clipboard`);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleCopyLink = async () => {
    await navigator.clipboard.writeText(shareUrl);
    toast.success("Link lowongan disalin ke clipboard");
    setShareDialogOpen(false);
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
                <button
                  onClick={() => handleCopy(value, label)}
                  className="p-1 hover:bg-gray-100 rounded transition-colors cursor-pointer"
                >
                  {copiedField === label ? (
                    <Check className="h-3 w-3 text-green-500" />
                  ) : (
                    <Copy className="h-3 w-3 text-gray-400" />
                  )}
                </button>
              </TooltipTrigger>
              <TooltipContent>Salin {label}</TooltipContent>
            </Tooltip>
          )}
        </div>
      </div>
    </div>
  );

  const getCompanyInitials = (name: string) =>
    name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);

  return (
    <TooltipProvider>
      <div className="space-y-5 max-h-[75vh] overflow-y-auto pr-2">
        {/* Header */}
        <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 p-5 text-white">
          <div className="absolute top-0 right-0 -mr-12 -mt-12 h-32 w-32 rounded-full bg-white/10" />
          <div className="absolute bottom-0 left-0 -ml-12 -mb-12 h-24 w-24 rounded-full bg-white/10" />
          <div className="relative z-10">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <h2 className="text-xl font-bold">{lowongan.judul}</h2>
                <div className="flex items-center gap-2 mt-2 flex-wrap">
                  <Badge className={`${tipeConfig.color} text-white gap-1`}>
                    <tipeConfig.icon className="h-3 w-3" />
                    {tipeConfig.label}
                  </Badge>
                  {lowongan.is_active ? (
                    <Badge
                      variant="outline"
                      className="bg-emerald-500/20 text-white border-emerald-400 gap-1"
                    >
                      <CheckCircle className="h-3 w-3" /> Aktif
                    </Badge>
                  ) : (
                    <Badge
                      variant="outline"
                      className="bg-rose-500/20 text-white border-rose-400 gap-1"
                    >
                      <XCircle className="h-3 w-3" /> Nonaktif
                    </Badge>
                  )}
                  {daysRemaining && !daysRemaining.expired && (
                    <Badge
                      variant="outline"
                      className={`${isExpiringSoon ? "bg-amber-500/20 border-amber-400" : "bg-white/20"} text-white border-white/30 gap-1`}
                    >
                      <Timer className="h-3 w-3" />
                      {daysRemaining.days} hari lagi
                    </Badge>
                  )}
                </div>
              </div>
              <div className="flex gap-2">
                <Dialog
                  open={shareDialogOpen}
                  onOpenChange={setShareDialogOpen}
                >
                  <DialogTrigger>
                    <div className="bg-white/10 hover:bg-white/20 text-white">
                      <Share2 className="h-4 w-4" />
                    </div>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                      <DialogTitle>Bagikan Lowongan</DialogTitle>
                      <DialogDescription>
                        Bagikan lowongan ini ke media sosial atau salin linknya
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="grid grid-cols-4 gap-3">
                        <Button
                          variant="outline"
                          className="flex flex-col items-center gap-1 h-auto py-2"
                          onClick={() =>
                            window.open(shareLinks.facebook, "_blank")
                          }
                        >
                          <FacebookIcon />
                          <span className="text-xs">Facebook</span>
                        </Button>
                        <Button
                          variant="outline"
                          className="flex flex-col items-center gap-1 h-auto py-2"
                          onClick={() =>
                            window.open(shareLinks.twitter, "_blank")
                          }
                        >
                          <TwitterIcon />
                          <span className="text-xs">Twitter</span>
                        </Button>
                        <Button
                          variant="outline"
                          className="flex flex-col items-center gap-1 h-auto py-2"
                          onClick={() =>
                            window.open(shareLinks.linkedin, "_blank")
                          }
                        >
                          <LinkedinIcon />
                          <span className="text-xs">LinkedIn</span>
                        </Button>
                        <Button
                          variant="outline"
                          className="flex flex-col items-center gap-1 h-auto py-2"
                          onClick={() =>
                            window.open(shareLinks.whatsapp, "_blank")
                          }
                        >
                          <WhatsAppIcon />
                          <span className="text-xs">WhatsApp</span>
                        </Button>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="grid flex-1 gap-2">
                          <Label htmlFor="link" className="sr-only">
                            Link
                          </Label>
                          <Input
                            id="link"
                            defaultValue={shareUrl}
                            readOnly
                            className="text-sm"
                          />
                        </div>
                        <Button
                          onClick={handleCopyLink}
                          size="sm"
                          className="px-3"
                        >
                          <LinkIcon className="h-4 w-4" />
                        </Button>
                      </div>
                      <Separator />
                      <Button
                        variant="outline"
                        className="w-full gap-2"
                        onClick={() => window.print()}
                      >
                        <Printer className="h-4 w-4" /> Cetak
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
                {onEdit && (
                  <Tooltip>
                    <TooltipTrigger>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="bg-white/10 hover:bg-white/20 text-white"
                        onClick={onEdit}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>Edit Lowongan</TooltipContent>
                  </Tooltip>
                )}
                {onDelete && (
                  <Tooltip>
                    <TooltipTrigger>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="bg-white/10 hover:bg-rose-500/50 text-white"
                        onClick={onDelete}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>Hapus Lowongan</TooltipContent>
                  </Tooltip>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Company Info */}
        <Card className="shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center gap-4">
              <Avatar className="h-14 w-14 border shadow-sm">
                <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-500 text-white text-base font-semibold">
                  {lowongan.perusahaan?.nama
                    ? getCompanyInitials(lowongan.perusahaan.nama)
                    : "PT"}
                </AvatarFallback>
              </Avatar>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-semibold text-gray-900">
                    {lowongan.perusahaan?.nama || "Perusahaan"}
                  </h3>
                  <Badge variant="outline" className="text-xs gap-1">
                    <Shield className="h-3 w-3" /> Terverifikasi
                  </Badge>
                </div>
                <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
                  <span className="flex items-center gap-1">
                    <Building className="h-3 w-3" /> Perusahaan Mitra
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="h-3 w-3" /> 100+ Karyawan
                  </span>
                  <span className="flex items-center gap-1">
                    <Star className="h-3 w-3" /> Rating 4.8
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="bg-blue-50 rounded-lg p-3 text-center border border-blue-100">
            <DollarSign className="h-5 w-5 mx-auto mb-1 text-blue-600" />
            <p className="text-xs text-gray-500">Gaji</p>
            <p className="text-sm font-semibold text-gray-900">
              {formatCurrency(lowongan.gaji_minimal)}
              {lowongan.gaji_minimal && lowongan.gaji_maksimal && " - "}
              {formatCurrency(lowongan.gaji_maksimal)}
            </p>
          </div>
          <div className="bg-emerald-50 rounded-lg p-3 text-center border border-emerald-100">
            <MapPin className="h-5 w-5 mx-auto mb-1 text-emerald-600" />
            <p className="text-xs text-gray-500">Lokasi</p>
            <p className="text-sm font-semibold text-gray-900">
              {lowongan.lokasi || "-"}
            </p>
          </div>
          <div className="bg-amber-50 rounded-lg p-3 text-center border border-amber-100">
            <Calendar className="h-5 w-5 mx-auto mb-1 text-amber-600" />
            <p className="text-xs text-gray-500">Dibuat</p>
            <p className="text-sm font-semibold text-gray-900">
              {formatDate(lowongan.dibuat_pada)}
            </p>
          </div>
          <div className="bg-purple-50 rounded-lg p-3 text-center border border-purple-100">
            <Clock className="h-5 w-5 mx-auto mb-1 text-purple-600" />
            <p className="text-xs text-gray-500">Berakhir</p>
            <p className="text-sm font-semibold text-gray-900">
              {lowongan.tanggal_berakhir
                ? formatDate(lowongan.tanggal_berakhir)
                : "Tidak terbatas"}
            </p>
          </div>
        </div>

        {/* Deskripsi */}
        <Card className="shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <FileText className="h-4 w-4 text-blue-500" /> Deskripsi Pekerjaan
            </CardTitle>
          </CardHeader>
          <CardContent>
            {lowongan.deskripsi ? (
              <p className="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">
                {lowongan.deskripsi}
              </p>
            ) : (
              <p className="text-sm text-gray-500 italic">
                Tidak ada deskripsi
              </p>
            )}
          </CardContent>
        </Card>

        {/* Persyaratan */}
        <Card className="shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <ListChecks className="h-4 w-4 text-emerald-500" /> Persyaratan
            </CardTitle>
          </CardHeader>
          <CardContent>
            {lowongan.persyaratan ? (
              <div className="space-y-2">
                {lowongan.persyaratan.split("\n").map(
                  (item, idx) =>
                    item.trim() && (
                      <div key={idx} className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" />
                        <p className="text-sm text-gray-700">{item}</p>
                      </div>
                    ),
                )}
              </div>
            ) : (
              <p className="text-sm text-gray-500 italic">
                Tidak ada persyaratan khusus
              </p>
            )}
          </CardContent>
        </Card>

        {/* Informasi Lengkap */}
        <Card className="shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <Briefcase className="h-4 w-4 text-purple-500" /> Informasi
              Lengkap
            </CardTitle>
            <CardDescription>Detail lengkap lowongan pekerjaan</CardDescription>
          </CardHeader>
          <CardContent className="space-y-0 divide-y">
            <InfoItem
              icon={Briefcase}
              label="Posisi"
              value={lowongan.judul}
              copyable
            />
            <InfoItem
              icon={Building}
              label="Perusahaan"
              value={lowongan.perusahaan?.nama || "-"}
              copyable
            />
            <InfoItem icon={MapPin} label="Lokasi" value={lowongan.lokasi} />
            <InfoItem
              icon={DollarSign}
              label="Gaji Minimal"
              value={formatCurrency(lowongan.gaji_minimal)}
            />
            <InfoItem
              icon={DollarSign}
              label="Gaji Maksimal"
              value={formatCurrency(lowongan.gaji_maksimal)}
            />
            <InfoItem
              icon={TrendingUp}
              label="Tipe Pekerjaan"
              value={tipeConfig.label}
            />
            <InfoItem
              icon={CalendarDays}
              label="Tanggal Berakhir"
              value={formatDate(lowongan.tanggal_berakhir)}
            />
            <InfoItem
              icon={Clock}
              label="Dibuat Pada"
              value={formatDate(lowongan.dibuat_pada)}
            />
            <InfoItem
              icon={Clock}
              label="Terakhir Diperbarui"
              value={formatDate(lowongan.diperbarui_pada)}
            />
          </CardContent>
        </Card>

        {/* Warning */}
        {isExpiringSoon && (
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
            <div className="flex items-center gap-2 text-amber-700">
              <Timer className="h-4 w-4" />
              <p className="text-sm font-medium">Segera Berakhir!</p>
            </div>
            <p className="text-xs text-amber-600 mt-1">
              Lowongan ini akan berakhir dalam {daysRemaining?.days} hari.
            </p>
            <Progress
              value={Math.min(
                100,
                ((7 - (daysRemaining?.days || 0)) / 7) * 100,
              )}
              className="mt-2 h-1.5"
            />
          </div>
        )}
        {daysRemaining?.expired && (
          <div className="bg-rose-50 border border-rose-200 rounded-lg p-3">
            <div className="flex items-center gap-2 text-rose-700">
              <XCircle className="h-4 w-4" />
              <p className="text-sm font-medium">Lowongan Telah Berakhir</p>
            </div>
            <p className="text-xs text-rose-600 mt-1">
              Lowongan ini sudah tidak aktif dan tidak menerima lamaran baru.
            </p>
          </div>
        )}
      </div>
    </TooltipProvider>
  );
}
