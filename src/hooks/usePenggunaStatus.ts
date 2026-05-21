// src/hooks/usePenggunaStatus.ts
import { useState, useEffect, useCallback } from 'react';
import { toast } from 'sonner';
import { PenggunaWithStatus, PenggunaStats } from '@/types/riwayat-status';

interface FetchParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
}

export function usePenggunaStatus() {
  const [data, setData] = useState<PenggunaWithStatus[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalData, setTotalData] = useState(0);
  const [filters, setFilters] = useState({
    search: '',
    status: '',
  });

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      let url = `/api/riwayat-status?page=${currentPage}&limit=10`;
      if (filters.search) url += `&search=${encodeURIComponent(filters.search)}`;
      if (filters.status) url += `&status=${filters.status}`;
      
      const response = await fetch(url);
      const result = await response.json();
      
      if (result.success) {
        setData(result.data);
        setTotalData(result.pagination.total);
        setTotalPages(result.pagination.totalPages);
      } else {
        toast.error(result.error || 'Gagal mengambil data');
      }
    } catch (error) {
      console.error('Error fetching data:', error);
      toast.error('Gagal mengambil data pengguna');
    } finally {
      setLoading(false);
    }
  }, [currentPage, filters]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const getStats = useCallback((): PenggunaStats => {
    return {
      total: data.length,
      aktif: data.filter(p => p.is_active).length,
      nonaktif: data.filter(p => !p.is_active).length,
      bekerja: data.filter(p => p.status_saat_ini === 'BEKERJA').length,
      kuliah: data.filter(p => p.status_saat_ini === 'KULIAH').length,
      sekolah: data.filter(p => p.status_saat_ini === 'SEKOLAH').length,
      menganggur: data.filter(p => p.status_saat_ini === 'MENGANGGUR').length,
      magang: data.filter(p => p.status_saat_ini === 'MAGANG').length,
    };
  }, [data]);

  const updateFilter = (key: string, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setCurrentPage(1);
  };

  const refresh = useCallback(() => {
    fetchData();
  }, [fetchData]);

  return {
    data,
    loading,
    currentPage,
    totalPages,
    totalData,
    filters,
    stats: getStats(),
    setCurrentPage,
    updateFilter,
    refresh,
  };
}