"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Plus, RefreshCw } from "lucide-react";
import { useLowongan } from "@/hooks/useLowongan";
import { StatsCards } from "@/components/admin/lowongan/StatsCards";
import { FilterSection } from "@/components/admin/lowongan/FilterSection";
import { LowonganTable } from "@/components/admin/lowongan/LowonganTable";
import { LowonganForm } from "@/components/admin/lowongan/LowonganForm";
import { LowonganDetail } from "@/components/admin/lowongan/LowonganDetail";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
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
import { Lowongan } from "@/types/lowongan";
import { Skeleton } from "@/components/ui/skeleton";

export default function LowonganDashboard() {
  const {
    data,
    loading,
    currentPage,
    totalPages,
    totalData,
    filters,
    stats,
    setCurrentPage,
    updateFilter,
    createLowongan,
    updateLowongan,
    deleteLowongan,
    refresh,
    getDetail,
    clearDetail,
  } = useLowongan();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMode, setDialogMode] = useState<"create" | "edit" | "view">(
    "create",
  );
  const [selectedLowongan, setSelectedLowongan] = useState<Lowongan | null>(
    null,
  );
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleCreate = () => {
    setSelectedLowongan(null);
    setDialogMode("create");
    setDialogOpen(true);
  };

  const handleEdit = async (lowongan: Lowongan) => {
    const detail = await getDetail(lowongan.id);
    if (detail) {
      setSelectedLowongan(detail);
      setDialogMode("edit");
      setDialogOpen(true);
    }
  };

  const handleView = async (lowongan: Lowongan) => {
    const detail = await getDetail(lowongan.id);
    if (detail) {
      setSelectedLowongan(detail);
      setDialogMode("view");
      setDialogOpen(true);
    }
  };

  const handleDelete = (id: string) => {
    setDeletingId(id);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (deletingId) {
      const success = await deleteLowongan(deletingId);
      if (success) {
        setDeleteDialogOpen(false);
        setDeletingId(null);
      }
    }
  };

  const handleSubmit = async (formData: any) => {
    let success = false;
    if (dialogMode === "create") {
      success = await createLowongan(formData);
    } else if (dialogMode === "edit" && selectedLowongan) {
      success = await updateLowongan(selectedLowongan.id, formData);
    }
    if (success) {
      setDialogOpen(false);
      clearDetail();
    }
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    clearDetail();
  };

  if (loading && data.length === 0) {
    return <LowonganDashboardSkeleton />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
      <div className="container mx-auto px-4 py-6 md:px-6 lg:px-8 space-y-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent">
              Manajemen Lowongan
            </h1>
            <p className="text-muted-foreground mt-1">
              Kelola data lowongan pekerjaan dan magang secara terpusat
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={refresh}>
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
            <Button
              onClick={handleCreate}
              className="bg-gradient-to-r from-blue-600 to-blue-700"
            >
              <Plus className="h-4 w-4 mr-2" />
              Tambah Lowongan
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <StatsCards stats={stats} />

        {/* Filter Section */}
        <FilterSection
          search={filters.search}
          tipe={filters.tipe}
          onSearchChange={(value) => updateFilter("search", value)}
          onFilterChange={updateFilter}
          onApply={refresh}
        />

        {/* Table Section */}
        <LowonganTable
          data={data}
          loading={loading}
          currentPage={currentPage}
          totalPages={totalPages}
          totalData={totalData}
          onPageChange={setCurrentPage}
          onView={handleView}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>

      {/* Form/Detail Dialog */}
      <Dialog open={dialogOpen} onOpenChange={handleCloseDialog}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {dialogMode === "create" && "Tambah Lowongan Baru"}
              {dialogMode === "edit" && "Edit Data Lowongan"}
              {dialogMode === "view" && "Detail Lowongan"}
            </DialogTitle>
            <DialogDescription>
              {dialogMode === "create" &&
                "Isi form berikut untuk menambahkan lowongan baru"}
              {dialogMode === "edit" && "Edit data lowongan yang sudah ada"}
              {dialogMode === "view" && "Informasi lengkap data lowongan"}
            </DialogDescription>
          </DialogHeader>

          {dialogMode === "view" && selectedLowongan ? (
            <LowonganDetail lowongan={selectedLowongan} />
          ) : (
            <LowonganForm
              initialData={selectedLowongan}
              mode={dialogMode as "create" | "edit"}
              onSubmit={handleSubmit}
              onCancel={handleCloseDialog}
              loading={loading}
            />
          )}
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Konfirmasi Hapus</AlertDialogTitle>
            <AlertDialogDescription>
              Apakah Anda yakin ingin menghapus lowongan ini? Tindakan ini tidak
              dapat dibatalkan.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Batal</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              className="bg-rose-600 hover:bg-rose-700"
            >
              Hapus
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

function LowonganDashboardSkeleton() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
      <div className="container mx-auto px-4 py-6 space-y-6">
        <div className="flex justify-between">
          <div className="space-y-2">
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-4 w-64" />
          </div>
          <div className="flex gap-2">
            <Skeleton className="h-10 w-24" />
            <Skeleton className="h-10 w-32" />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-32 rounded-xl" />
          ))}
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {[...Array(5)].map((_, i) => (
            <Skeleton key={i} className="h-24 rounded-lg" />
          ))}
        </div>
        <Skeleton className="h-40 rounded-xl" />
        <Skeleton className="h-96 rounded-xl" />
      </div>
    </div>
  );
}
