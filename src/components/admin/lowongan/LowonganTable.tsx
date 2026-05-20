"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  Edit,
  Trash2,
  MoreVertical,
  MapPin,
  CheckCircle,
  XCircle,
  Briefcase,
  Building,
} from "lucide-react";
import { Lowongan } from "@/types/lowongan";
import { TIPE_PEKERJAAN_CONFIG } from "@/lib/constants";
import { Card, CardContent } from "@/components/ui/card";

interface LowonganTableProps {
  data: Lowongan[];
  loading: boolean;
  currentPage: number;
  totalPages: number;
  totalData: number;
  onPageChange: (page: number) => void;
  onView: (lowongan: Lowongan) => void;
  onEdit: (lowongan: Lowongan) => void;
  onDelete: (id: string) => void;
}

const formatCurrency = (value: number | null) => {
  if (!value) return "-";
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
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

const getInitials = (name: string) => {
  return name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
};

const getTipeBadge = (tipe: string) => {
  const config = TIPE_PEKERJAAN_CONFIG[tipe];
  if (!config) return <Badge variant="outline">-</Badge>;
  return (
    <Badge className={`${config.color} text-white gap-1`}>
      <config.icon className="w-3 h-3" />
      {config.label}
    </Badge>
  );
};

export function LowonganTable({
  data,
  loading,
  currentPage,
  totalPages,
  totalData,
  onPageChange,
  onView,
  onEdit,
  onDelete,
}: LowonganTableProps) {
  if (loading) return <LowonganTableSkeleton />;
  if (data.length === 0) return <EmptyState />;

  return (
    <div className="space-y-4">
      {/* Desktop Table */}
      <div className="hidden md:block rounded-lg border overflow-hidden">
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow>
              <TableHead className="w-[250px]">Lowongan</TableHead>
              <TableHead>Tipe</TableHead>
              <TableHead>Lokasi</TableHead>
              <TableHead>Gaji</TableHead>
              <TableHead>Berakhir</TableHead>
              <TableHead className="w-[70px] text-right">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((lowongan) => (
              <TableRow
                key={lowongan.id}
                className="hover:bg-muted/30 transition-colors"
              >
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-500 text-white text-sm">
                        {getInitials(lowongan.judul)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-foreground">
                        {lowongan.judul}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {lowongan.perusahaan?.nama || "-"}
                      </p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>{getTipeBadge(lowongan.tipe_pekerjaan)}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    <MapPin className="h-3 w-3 text-muted-foreground" />
                    <span className="text-sm">{lowongan.lokasi || "-"}</span>
                  </div>
                </TableCell>
                <TableCell className="text-sm">
                  {lowongan.gaji_minimal
                    ? formatCurrency(lowongan.gaji_minimal)
                    : "-"}
                  {lowongan.gaji_minimal && lowongan.gaji_maksimal && " - "}
                  {lowongan.gaji_maksimal
                    ? formatCurrency(lowongan.gaji_maksimal)
                    : ""}
                </TableCell>

                <TableCell className="text-sm">
                  {formatDate(lowongan.tanggal_berakhir)}
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-48">
                      <DropdownMenuItem onClick={() => onView(lowongan)}>
                        <Eye className="h-4 w-4 mr-2" /> Lihat Detail
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => onEdit(lowongan)}>
                        <Edit className="h-4 w-4 mr-2" /> Edit
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        onClick={() => onDelete(lowongan.id)}
                        className="text-rose-600"
                      >
                        <Trash2 className="h-4 w-4 mr-2" /> Hapus
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Mobile Cards */}
      <div className="grid grid-cols-1 gap-3 md:hidden">
        {data.map((lowongan) => (
          <Card key={lowongan.id} className="overflow-hidden">
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-500 text-white">
                      {getInitials(lowongan.judul)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-foreground">
                      {lowongan.judul}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {lowongan.perusahaan?.nama || "-"}
                    </p>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {getTipeBadge(lowongan.tipe_pekerjaan)}
                    </div>
                  </div>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => onView(lowongan)}>
                      <Eye className="h-4 w-4 mr-2" /> Lihat Detail
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onEdit(lowongan)}>
                      <Edit className="h-4 w-4 mr-2" /> Edit
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={() => onDelete(lowongan.id)}
                      className="text-rose-600"
                    >
                      <Trash2 className="h-4 w-4 mr-2" /> Hapus
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              <div className="mt-3 pt-3 border-t space-y-2">
                <div className="flex items-center gap-2 text-xs">
                  <MapPin className="h-3 w-3 text-muted-foreground" />
                  <span className="text-muted-foreground">
                    {lowongan.lokasi || "-"}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <Briefcase className="h-3 w-3 text-muted-foreground" />
                  <span className="text-muted-foreground">
                    {lowongan.gaji_minimal
                      ? formatCurrency(lowongan.gaji_minimal)
                      : "-"}
                    {lowongan.gaji_minimal && lowongan.gaji_maksimal && " - "}
                    {lowongan.gaji_maksimal
                      ? formatCurrency(lowongan.gaji_maksimal)
                      : ""}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge
                    variant={lowongan.is_active ? "default" : "destructive"}
                    className="text-xs"
                  >
                    {lowongan.is_active ? "Aktif" : "Nonaktif"}
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    Berakhir: {formatDate(lowongan.tanggal_berakhir)}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex flex-col xs:flex-row items-center justify-between gap-3">
        <div className="text-sm text-muted-foreground order-2 xs:order-1">
          Menampilkan {data.length} dari {totalData} data
        </div>
        <div className="flex gap-2 order-1 xs:order-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <div className="flex items-center gap-1">
            <span className="text-sm text-muted-foreground">Halaman</span>
            <Badge variant="secondary" className="font-mono">
              {currentPage}
            </Badge>
            <span className="text-sm text-muted-foreground">
              dari {totalPages}
            </span>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}

function LowonganTableSkeleton() {
  return (
    <div className="space-y-4">
      {[...Array(5)].map((_, i) => (
        <div key={i} className="flex items-center gap-4 p-4 border-b">
          <div className="h-10 w-10 rounded-full bg-muted animate-pulse" />
          <div className="flex-1 space-y-2">
            <div className="h-4 w-48 bg-muted animate-pulse rounded" />
            <div className="h-3 w-32 bg-muted animate-pulse rounded" />
          </div>
          <div className="h-8 w-20 bg-muted animate-pulse rounded" />
          <div className="h-8 w-20 bg-muted animate-pulse rounded" />
          <div className="h-8 w-8 bg-muted animate-pulse rounded" />
        </div>
      ))}
    </div>
  );
}

function EmptyState() {
  return (
    <div className="text-center py-12">
      <Briefcase className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
      <p className="text-muted-foreground">Belum ada data lowongan</p>
    </div>
  );
}
