"use client";

import { useState } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { ChevronLeft, ChevronRight, Eye, Edit, Trash2, MoreVertical, Mail, Phone, CheckCircle, XCircle, Users } from "lucide-react";
import { Pengguna } from "@/types/index";
import { ROLE_CONFIG, STATUS_CONFIG } from "@/lib/constants";
import { Card, CardContent } from "@/components/ui/card";

interface PenggunaTableProps {
  data: Pengguna[];
  loading: boolean;
  currentPage: number;
  totalPages: number;
  totalData: number;
  onPageChange: (page: number) => void;
  onView: (pengguna: Pengguna) => void;
  onEdit: (pengguna: Pengguna) => void;
  onDelete: (id: string) => void;
}

const getInitials = (name: string) => {
  return name.split(" ").map((word) => word[0]).join("").toUpperCase().slice(0, 2);
};

const getRoleBadge = (role: string) => {
  const config = ROLE_CONFIG[role];
  if (!config) return null;
  return (
    <Badge className={`${config.bgColor} ${config.color} border-0 gap-1 text-xs px-1.5 py-0 sm:px-2 sm:py-0.5`}>
      <config.icon className="w-3 h-3" />
      <span className="hidden sm:inline">{config.label}</span>
    </Badge>
  );
};

const getStatusBadge = (status: string) => {
  const config = STATUS_CONFIG[status];
  if (!config) return null;
  return (
    <Badge variant="outline" className={`${config.color} border-0 gap-1 text-xs px-1.5 py-0 sm:px-2 sm:py-0.5`}>
      <config.icon className="w-3 h-3" />
      <span className="hidden sm:inline">{config.label}</span>
    </Badge>
  );
};

export function PenggunaTable({
  data,
  loading,
  currentPage,
  totalPages,
  totalData,
  onPageChange,
  onView,
  onEdit,
  onDelete,
}: PenggunaTableProps) {
  if (loading) {
    return <PenggunaTableSkeleton />;
  }

  if (data.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="space-y-4">
      {/* Desktop Table - hidden on mobile */}
      <div className="hidden md:block rounded-lg border overflow-hidden">
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow>
              <TableHead className="w-[280px]">Pengguna</TableHead>
              <TableHead>Kontak</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Info Akademik</TableHead>
              <TableHead className="w-[70px] text-right">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((pengguna) => (
              <TableRow key={pengguna.id} className="hover:bg-muted/30 transition-colors">
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-500 text-white text-sm">
                        {getInitials(pengguna.nama)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-foreground">{pengguna.nama}</p>
                      <p className="text-xs text-muted-foreground">NISN: {pengguna.nisn}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="space-y-1">
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Mail className="h-3 w-3" />
                      <span className="truncate max-w-[150px]">{pengguna.email}</span>
                    </div>
                    {pengguna.telepon && (
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Phone className="h-3 w-3" />
                        <span>{pengguna.telepon}</span>
                      </div>
                    )}
                  </div>
                </TableCell>
                <TableCell>{getRoleBadge(pengguna.peran)}</TableCell>
                <TableCell>
                  <div className="space-y-1">
                    {getStatusBadge(pengguna.status_saat_ini)}
                    {pengguna.is_active ? (
                      <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200 gap-1 text-xs">
                        <CheckCircle className="w-3 h-3" />
                        Aktif
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="bg-rose-50 text-rose-700 border-rose-200 gap-1 text-xs">
                        <XCircle className="w-3 h-3" />
                        Nonaktif
                      </Badge>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="text-sm">
                    {pengguna.angkatan && (
                      <p className="font-medium text-foreground">Angkatan {pengguna.angkatan}</p>
                    )}
                    {pengguna.jurusan && (
                      <p className="text-xs text-muted-foreground mt-0.5">{pengguna.jurusan}</p>
                    )}
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  {/* PERBAIKAN: Hapus Button di dalam DropdownMenuTrigger */}
                  <DropdownMenu>
                    <DropdownMenuTrigger >
                      <div className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground h-8 w-8">
                        <MoreVertical className="h-4 w-4" />
                      </div>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-48">
                      <DropdownMenuItem onClick={() => onView(pengguna)}>
                        <Eye className="h-4 w-4 mr-2" />
                        Lihat Detail
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => onEdit(pengguna)}>
                        <Edit className="h-4 w-4 mr-2" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={() => onDelete(pengguna.id)} className="text-rose-600">
                        <Trash2 className="h-4 w-4 mr-2" />
                        Hapus
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Mobile Cards - visible on mobile only */}
      <div className="grid grid-cols-1 gap-3 md:hidden">
        {data.map((pengguna) => (
          <Card key={pengguna.id} className="overflow-hidden">
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-500 text-white">
                      {getInitials(pengguna.nama)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-foreground">{pengguna.nama}</p>
                    <p className="text-xs text-muted-foreground">NISN: {pengguna.nisn}</p>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {getRoleBadge(pengguna.peran)}
                      {getStatusBadge(pengguna.status_saat_ini)}
                    </div>
                  </div>
                </div>
                {/* PERBAIKAN: Hapus Button di dalam DropdownMenuTrigger */}
                <DropdownMenu>
                  <DropdownMenuTrigger >
                    <div className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground h-8 w-8">
                      <MoreVertical className="h-4 w-4" />
                    </div>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => onView(pengguna)}>
                      <Eye className="h-4 w-4 mr-2" />
                      Lihat Detail
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onEdit(pengguna)}>
                      <Edit className="h-4 w-4 mr-2" />
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => onDelete(pengguna.id)} className="text-rose-600">
                      <Trash2 className="h-4 w-4 mr-2" />
                      Hapus
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              <div className="mt-3 pt-3 border-t space-y-2">
                <div className="flex items-center gap-2 text-xs">
                  <Mail className="h-3 w-3 text-muted-foreground" />
                  <span className="text-muted-foreground break-all">{pengguna.email}</span>
                </div>
                {pengguna.telepon && (
                  <div className="flex items-center gap-2 text-xs">
                    <Phone className="h-3 w-3 text-muted-foreground" />
                    <span className="text-muted-foreground">{pengguna.telepon}</span>
                  </div>
                )}
                <div className="flex items-center gap-2 text-xs">
                  <Badge variant={pengguna.is_active ? "default" : "destructive"} className="text-xs">
                    {pengguna.is_active ? "Aktif" : "Nonaktif"}
                  </Badge>
                  {pengguna.angkatan && (
                    <span className="text-muted-foreground">Angkatan {pengguna.angkatan}</span>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Pagination - Responsif */}
      <div className="flex flex-col xs:flex-row items-center justify-between gap-3">
        <div className="text-xs sm:text-sm text-muted-foreground order-2 xs:order-1">
          Menampilkan {data.length} dari {totalData} data
        </div>
        <div className="flex gap-2 order-1 xs:order-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="h-8 px-2 sm:h-9 sm:px-3"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <div className="flex items-center gap-1">
            <span className="text-xs sm:text-sm text-muted-foreground">Halaman</span>
            <Badge variant="secondary" className="font-mono text-xs sm:text-sm">
              {currentPage}
            </Badge>
            <span className="text-xs sm:text-sm text-muted-foreground">dari {totalPages}</span>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="h-8 px-2 sm:h-9 sm:px-3"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}

function PenggunaTableSkeleton() {
  return (
    <div className="space-y-4">
      {/* Desktop Skeleton */}
      <div className="hidden md:block space-y-2">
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
      {/* Mobile Skeleton */}
      <div className="grid grid-cols-1 gap-3 md:hidden">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="p-4 border rounded-lg space-y-3">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-full bg-muted animate-pulse" />
              <div className="flex-1 space-y-2">
                <div className="h-4 w-32 bg-muted animate-pulse rounded" />
                <div className="h-3 w-24 bg-muted animate-pulse rounded" />
              </div>
            </div>
            <div className="space-y-2">
              <div className="h-3 w-full bg-muted animate-pulse rounded" />
              <div className="h-3 w-2/3 bg-muted animate-pulse rounded" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="text-center py-12">
      <Users className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
      <p className="text-muted-foreground">Belum ada data pengguna</p>
    </div>
  );
}