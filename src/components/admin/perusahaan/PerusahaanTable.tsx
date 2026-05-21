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
  Mail,
  Phone,
  Building2,
  MapPin,
  Briefcase,
  AlertTriangle,
} from "lucide-react";
import { Perusahaan } from "@/types/perusahaan";
import { Card, CardContent } from "@/components/ui/card";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useState } from "react";
import { toast } from "sonner";

interface PerusahaanTableProps {
  data: Perusahaan[];
  loading: boolean;
  currentPage: number;
  totalPages: number;
  totalData: number;
  onPageChange: (page: number) => void;
  onView: (perusahaan: Perusahaan) => void;
  onEdit: (perusahaan: Perusahaan) => void;
  onDelete: (id: string) => void;
}

const getInitials = (name: string) => {
  return name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
};

export function PerusahaanTable({
  data,
  loading,
  currentPage,
  totalPages,
  totalData,
  onPageChange,
  onView,
  onEdit,
  onDelete,
}: PerusahaanTableProps) {
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedPerusahaan, setSelectedPerusahaan] =
    useState<Perusahaan | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDeleteClick = (perusahaan: Perusahaan) => {
    setSelectedPerusahaan(perusahaan);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (!selectedPerusahaan) return;

    setIsDeleting(true);
    try {
      await onDelete(selectedPerusahaan.id);
      setDeleteDialogOpen(false);
      setSelectedPerusahaan(null);
      toast.success(`Perusahaan "${selectedPerusahaan.nama}" berhasil dihapus`);
    } catch (error) {
      console.error("Error deleting:", error);
      toast.error("Gagal menghapus perusahaan");
    } finally {
      setIsDeleting(false);
    }
  };

  if (loading) return <PerusahaanTableSkeleton />;
  if (data.length === 0) return <EmptyState />;

  return (
    <>
      <div className="space-y-4">
        {/* Desktop Table */}
        <div className="hidden md:block rounded-lg border overflow-hidden">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead className="w-[280px]">Perusahaan</TableHead>
                <TableHead>Kontak</TableHead>
                <TableHead>Lokasi</TableHead>
                <TableHead>Lowongan</TableHead>
                <TableHead className="w-[70px] text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((perusahaan) => (
                <TableRow
                  key={perusahaan.id}
                  className="hover:bg-muted/30 transition-colors"
                >
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-500 text-white text-sm">
                          {getInitials(perusahaan.nama)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-foreground">
                          {perusahaan.nama}
                        </p>
                        <p className="text-xs text-muted-foreground truncate max-w-[200px]">
                          {perusahaan.website || "-"}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      {perusahaan.email && (
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Mail className="h-3 w-3" />
                          <span className="truncate max-w-[150px]">
                            {perusahaan.email}
                          </span>
                        </div>
                      )}
                      {perusahaan.telepon && (
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Phone className="h-3 w-3" />
                          <span>{perusahaan.telepon}</span>
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <MapPin className="h-3 w-3 text-muted-foreground" />
                      <span className="text-sm">
                        {perusahaan.alamat
                          ? perusahaan.alamat.split(",")[0]
                          : "-"}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="gap-1">
                      <Briefcase className="h-3 w-3" />
                      {perusahaan.total_lowongan || 0} Lowongan
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger>
                        <div className="h-8 w-8">
                          <MoreVertical className="h-4 w-4" />
                        </div>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-48">
                        <DropdownMenuItem onClick={() => onView(perusahaan)}>
                          <Eye className="h-4 w-4 mr-2" /> Lihat Detail
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => onEdit(perusahaan)}>
                          <Edit className="h-4 w-4 mr-2" /> Edit
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          onClick={() => handleDeleteClick(perusahaan)}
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
          {data.map((perusahaan) => (
            <Card key={perusahaan.id} className="overflow-hidden">
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-12 w-12">
                      <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-500 text-white">
                        {getInitials(perusahaan.nama)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold text-foreground">
                        {perusahaan.nama}
                      </p>
                      <div className="flex flex-wrap gap-1 mt-1">
                        <Badge variant="secondary" className="text-xs">
                          <Briefcase className="h-3 w-3 mr-1" />
                          {perusahaan.total_lowongan || 0} Lowongan
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger>
                      <div className="h-8 w-8">
                        <MoreVertical className="h-4 w-4" />
                      </div>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => onView(perusahaan)}>
                        <Eye className="h-4 w-4 mr-2" /> Lihat Detail
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => onEdit(perusahaan)}>
                        <Edit className="h-4 w-4 mr-2" /> Edit
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        onClick={() => handleDeleteClick(perusahaan)}
                        className="text-rose-600"
                      >
                        <Trash2 className="h-4 w-4 mr-2" /> Hapus
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
                <div className="mt-3 pt-3 border-t space-y-2">
                  {perusahaan.email && (
                    <div className="flex items-center gap-2 text-xs">
                      <Mail className="h-3 w-3 text-muted-foreground" />
                      <span className="text-muted-foreground">
                        {perusahaan.email}
                      </span>
                    </div>
                  )}
                  {perusahaan.telepon && (
                    <div className="flex items-center gap-2 text-xs">
                      <Phone className="h-3 w-3 text-muted-foreground" />
                      <span className="text-muted-foreground">
                        {perusahaan.telepon}
                      </span>
                    </div>
                  )}
                  {perusahaan.alamat && (
                    <div className="flex items-center gap-2 text-xs">
                      <MapPin className="h-3 w-3 text-muted-foreground" />
                      <span className="text-muted-foreground line-clamp-2">
                        {perusahaan.alamat}
                      </span>
                    </div>
                  )}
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

      {/* Delete Confirmation Dialog - SATU KONFIRMASI */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-red-500" />
              Konfirmasi Hapus Perusahaan
            </AlertDialogTitle>
            <AlertDialogDescription>
              <p>
                Apakah Anda yakin ingin menghapus perusahaan{" "}
                <strong className="font-semibold">
                  {selectedPerusahaan?.nama}
                </strong>
                ?
              </p>
              {selectedPerusahaan &&
                selectedPerusahaan.total_lowongan &&
                selectedPerusahaan.total_lowongan > 0 && (
                  <div className="mt-3 p-3 bg-amber-50 rounded-lg border border-amber-200">
                    <p className="text-sm text-amber-800">
                      <AlertTriangle className="h-4 w-4 inline mr-2" />
                      Perusahaan ini memiliki{" "}
                      <strong>
                        {selectedPerusahaan.total_lowongan} lowongan
                      </strong>{" "}
                      yang akan ikut terhapus.
                    </p>
                  </div>
                )}
              <p className="text-sm text-muted-foreground mt-3">
                Tindakan ini tidak dapat dibatalkan. Semua data terkait
                perusahaan akan dihapus secara permanen.
              </p>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>Batal</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              className="bg-red-600 hover:bg-red-700"
              disabled={isDeleting}
            >
              {isDeleting ? (
                <div className="flex items-center gap-2">
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  <span>Menghapus...</span>
                </div>
              ) : (
                "Ya, Hapus Perusahaan"
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

function PerusahaanTableSkeleton() {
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
      <Building2 className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
      <p className="text-muted-foreground">Belum ada data perusahaan</p>
    </div>
  );
}
