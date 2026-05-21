'use client';

import { useState } from 'react';
import { usePenggunaStatus } from '@/hooks/usePenggunaStatus';
import { StatsCards } from '@/components/admin/riwayat-status/StatsCards';
import { StatusDistribution } from '@/components/admin/riwayat-status/StatusDistribution';
import { FilterSection } from '@/components/admin/riwayat-status/FilterSection';
import { PenggunaStatusTable } from '@/components/admin/riwayat-status/PenggunaStatusTable';
import { PenggunaDetailDialog } from '@/components/admin/riwayat-status/PenggunaDetailDialog';
import { Skeleton } from '@/components/ui/skeleton';
import { PenggunaWithStatus } from '@/types/riwayat-status';

export default function PenggunaStatusDashboard() {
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
    refresh,
  } = usePenggunaStatus();

  const [selectedPengguna, setSelectedPengguna] = useState<PenggunaWithStatus | null>(null);
  const [detailDialogOpen, setDetailDialogOpen] = useState(false);

  const handleViewDetail = (pengguna: PenggunaWithStatus) => {
    setSelectedPengguna(pengguna);
    setDetailDialogOpen(true);
  };

  if (loading && data.length === 0) {
    return <DashboardSkeleton />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
      <div className="container mx-auto px-4 py-6 md:px-6 lg:px-8 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent">
            Dashboard Status Pengguna
          </h1>
          <p className="text-sm md:text-base text-muted-foreground mt-1">
            Pantau status terkini siswa dan alumni secara real-time
          </p>
        </div>

        {/* Stats Cards */}
        <StatsCards stats={stats} />

        {/* Status Distribution */}
        <StatusDistribution stats={stats} />

        {/* Filter Section */}
        <FilterSection
          search={filters.search}
          status={filters.status}
          onSearchChange={(value) => updateFilter('search', value)}
          onFilterChange={updateFilter}
          onApply={refresh}
        />

        {/* Table Section */}
        <PenggunaStatusTable
          data={data}
          loading={loading}
          currentPage={currentPage}
          totalPages={totalPages}
          totalData={totalData}
          onPageChange={setCurrentPage}
          onViewDetail={handleViewDetail}
        />
      </div>

      {/* Detail Dialog */}
      <PenggunaDetailDialog
        open={detailDialogOpen}
        onOpenChange={setDetailDialogOpen}
        pengguna={selectedPengguna}
      />
    </div>
  );
}

function DashboardSkeleton() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
      <div className="container mx-auto px-4 py-6 space-y-6">
        <div className="space-y-2">
          <Skeleton className="h-8 w-64" />
          <Skeleton className="h-4 w-96" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-32 rounded-xl" />)}
        </div>
        <Skeleton className="h-64 rounded-xl" />
        <Skeleton className="h-96 rounded-xl" />
      </div>
    </div>
  );
}