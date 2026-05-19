"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { UserPlus, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { usePengguna } from "@/hooks/usePengguna";
import { StatsCards } from "@/components/admin/pengguna/StatsCards";
import { FilterSection } from "@/components/admin/pengguna/FilterSection";
import { PenggunaTable } from "@/components/admin/pengguna/PenggunaTable";
import { PenggunaForm } from "@/components/admin/pengguna/PenggunaForm";
import { PenggunaDetail } from "@/components/admin/pengguna/PenggunaDetail";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { getAngkatanRange } from "@/lib/constants";
import { Pengguna } from "@/types/index";

export default function PenggunaDashboard() {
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
    createPengguna,
    updatePengguna,
    deletePengguna,
    refresh,
  } = usePengguna();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMode, setDialogMode] = useState<"create" | "edit" | "view">("create");
  const [selectedPengguna, setSelectedPengguna] = useState<Pengguna | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const angkatanRange = getAngkatanRange();
  const penyerapanKerja = stats.siswa + stats.alumni > 0
    ? Math.round((stats.bekerja / (stats.siswa + stats.alumni)) * 100)
    : 0;

  const handleCreate = () => {
    setSelectedPengguna(null);
    setDialogMode("create");
    setDialogOpen(true);
  };

  const handleEdit = (pengguna: Pengguna) => {
    setSelectedPengguna(pengguna);
    setDialogMode("edit");
    setDialogOpen(true);
  };

  const handleView = (pengguna: Pengguna) => {
    setSelectedPengguna(pengguna);
    setDialogMode("view");
    setDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    setDeletingId(id);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (deletingId) {
      const success = await deletePengguna(deletingId);
      if (success) {
        setDeleteDialogOpen(false);
        setDeletingId(null);
      }
    }
  };

  const handleSubmit = async (formData: any) => {
    let success = false;
    if (dialogMode === "create") {
      success = await createPengguna(formData);
    } else if (dialogMode === "edit" && selectedPengguna) {
      success = await updatePengguna(selectedPengguna.id, formData);
    }
    if (success) {
      setDialogOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
      <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6 md:py-8 space-y-4 sm:space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent">
              Manajemen Pengguna
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground mt-1">
              Kelola data pengguna, siswa, alumni, dan guru secara terpusat
            </p>
          </div>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              size="default" 
              onClick={refresh}
              title="Refresh data"
              className="h-9 sm:h-10 px-2 sm:px-3"
            >
              <RefreshCw className="h-4 w-4 sm:mr-2" />
              <span className="hidden sm:inline">Refresh</span>
            </Button>
            
            <Button
              onClick={handleCreate}
              className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 h-9 sm:h-10 px-3 sm:px-4"
            >
              <UserPlus className="h-4 w-4 sm:mr-2" />
              <span className="hidden sm:inline">Tambah Pengguna</span>
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <StatsCards
          total={stats.total}
          aktif={stats.aktif}
          siswaAlumni={stats.siswa + stats.alumni}
          penyerapanKerja={penyerapanKerja}
        />

        {/* Role & Status Distribution */}
        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          <StatCard label="Total Pengguna" value={stats.total} color="blue" />
          <StatCard label="Siswa" value={stats.siswa} color="blue" />
          <StatCard label="Alumni" value={stats.alumni} color="emerald" />
          <StatCard label="Admin & Guru" value={stats.admin} color="purple" />
        </div>

        <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2 sm:gap-3">
          <StatusCard label="Bekerja" value={stats.bekerja} color="emerald" />
          <StatusCard label="Kuliah" value={stats.kuliah} color="purple" />
          <StatusCard label="Sekolah" value={stats.sekolah} color="blue" />
          <StatusCard label="Menganggur" value={stats.menganggur} color="rose" />
          <StatusCard label="Magang" value={stats.magang} color="amber" />
        </div>

        {/* Filter Section */}
        <FilterSection
          search={filters.search}
          peran={filters.peran}
          status={filters.status}
          angkatan={filters.angkatan}
          angkatanRange={angkatanRange}
          onSearchChange={(value) => updateFilter("search", value)}
          onFilterChange={updateFilter}
          onApply={refresh}
        />

        {/* Table Section */}
        <PenggunaTable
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
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="w-[95vw] max-w-2xl max-h-[85vh] sm:max-h-[90vh] overflow-y-auto p-4 sm:p-6">
          <DialogHeader className="space-y-1 sm:space-y-2">
            <DialogTitle className="text-lg sm:text-xl">
              {dialogMode === "create" && "Tambah Pengguna Baru"}
              {dialogMode === "edit" && "Edit Data Pengguna"}
              {dialogMode === "view" && "Detail Pengguna"}
            </DialogTitle>
            <DialogDescription className="text-xs sm:text-sm">
              {dialogMode === "create" && "Isi form berikut untuk menambahkan pengguna baru"}
              {dialogMode === "edit" && "Edit data pengguna yang sudah ada"}
              {dialogMode === "view" && "Informasi lengkap data pengguna"}
            </DialogDescription>
          </DialogHeader>

          {dialogMode === "view" && selectedPengguna ? (
            <PenggunaDetail pengguna={selectedPengguna} />
          ) : (
            <PenggunaForm
              initialData={selectedPengguna}
              mode={dialogMode as "create" | "edit"}
              onSubmit={handleSubmit}
              onCancel={() => setDialogOpen(false)}
            />
          )}
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent className="w-[90vw] max-w-md">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-base sm:text-lg">Konfirmasi Hapus</AlertDialogTitle>
            <AlertDialogDescription className="text-xs sm:text-sm">
              Apakah Anda yakin ingin menghapus pengguna ini? Tindakan ini tidak dapat dibatalkan.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="flex-col sm:flex-row gap-2">
            <AlertDialogCancel className="w-full sm:w-auto">Batal</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-rose-600 hover:bg-rose-700 w-full sm:w-auto">
              Hapus
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

// Helper Components - Responsif
function StatCard({ label, value, color }: { label: string; value: number; color: string }) {
  const colors = {
    blue: "from-blue-50 to-blue-100 border-blue-200",
    emerald: "from-emerald-50 to-emerald-100 border-emerald-200",
    purple: "from-purple-50 to-purple-100 border-purple-200",
    rose: "from-rose-50 to-rose-100 border-rose-200",
  };

  const colorKey = color as keyof typeof colors;
  const gradientClass = colors[colorKey] || colors.blue;

  return (
    <div className={`bg-gradient-to-br ${gradientClass} rounded-lg p-3 sm:p-4 border shadow-sm`}>
      <p className="text-xs sm:text-sm text-muted-foreground">{label}</p>
      <p className="text-xl sm:text-2xl font-bold text-foreground mt-0.5 sm:mt-1">{value}</p>
    </div>
  );
}

function StatusCard({ label, value, color }: { label: string; value: number; color: string }) {
  const colors = {
    emerald: "bg-emerald-50 border-emerald-200",
    purple: "bg-purple-50 border-purple-200",
    blue: "bg-blue-50 border-blue-200",
    rose: "bg-rose-50 border-rose-200",
    amber: "bg-amber-50 border-amber-200",
  };

  const colorKey = color as keyof typeof colors;
  const bgClass = colors[colorKey] || colors.blue;

  return (
    <div className={`${bgClass} rounded-lg p-2 sm:p-3 text-center border shadow-sm`}>
      <p className="text-base sm:text-xl font-bold text-foreground">{value}</p>
      <p className="text-[10px] xs:text-xs text-muted-foreground truncate">{label}</p>
    </div>
  );
}