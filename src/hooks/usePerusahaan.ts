// src/hooks/usePerusahaan.ts
import { useState, useEffect, useCallback } from "react";
import { toast } from "sonner";
import { perusahaanService } from "@/services/perusahaanService";
import { Perusahaan, PerusahaanFormData, PerusahaanStats } from "@/types/perusahaan";

export function usePerusahaan() {
  const [data, setData] = useState<Perusahaan[]>([]);
  const [allData, setAllData] = useState<Perusahaan[]>([]);
  const [detailData, setDetailData] = useState<Perusahaan | null>(null);
  const [loading, setLoading] = useState(true);
  const [detailLoading, setDetailLoading] = useState(false);
  const [statsLoading, setStatsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalData, setTotalData] = useState(0);
  const [filters, setFilters] = useState({
    search: "",
  });

  const fetchAllStats = useCallback(async () => {
    setStatsLoading(true);
    try {
      const result = await perusahaanService.fetchAllStats();
      if (result.success && result.data) {
        setAllData(result.data);
      }
    } catch (error) {
      console.error("Error fetching stats:", error);
    } finally {
      setStatsLoading(false);
    }
  }, []);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const params: any = {
        page: currentPage,
        limit: 10,
      };
      
      if (filters.search && filters.search.trim() !== "") {
        params.search = filters.search;
      }
      
      const result = await perusahaanService.fetchAll(params);
      
      if (result.success && result.data) {
        setData(result.data);
        setTotalData(result.pagination?.total || 0);
        setTotalPages(result.pagination?.total_pages || 1);
      } else {
        toast.error(result.message || "Gagal mengambil data");
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      toast.error("Terjadi kesalahan saat mengambil data");
    } finally {
      setLoading(false);
    }
  }, [currentPage, filters]);

  const getDetail = useCallback(async (id: string): Promise<Perusahaan | null> => {
    setDetailLoading(true);
    try {
      const result = await perusahaanService.getById(id);
      
      if (result.success && result.data) {
        setDetailData(result.data);
        return result.data;
      } else {
        toast.error(result.message || "Gagal mengambil detail perusahaan");
        return null;
      }
    } catch (error) {
      console.error("Error fetching detail:", error);
      toast.error("Terjadi kesalahan saat mengambil detail");
      return null;
    } finally {
      setDetailLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
    fetchAllStats();
  }, [fetchData, fetchAllStats]);

  const createPerusahaan = async (formData: Partial<PerusahaanFormData>) => {
    setLoading(true);
    try {
      const result = await perusahaanService.create(formData);
      if (result.success) {
        toast.success(result.message || "Perusahaan berhasil ditambahkan");
        await fetchData();
        await fetchAllStats();
        return true;
      } else {
        toast.error(result.message || "Gagal menambahkan perusahaan");
        return false;
      }
    } catch (error) {
      toast.error("Terjadi kesalahan saat menyimpan data");
      return false;
    } finally {
      setLoading(false);
    }
  };

  const updatePerusahaan = async (id: string, formData: Partial<PerusahaanFormData>) => {
    setLoading(true);
    try {
      const result = await perusahaanService.update(id, formData);
      if (result.success) {
        toast.success(result.message || "Perusahaan berhasil diupdate");
        await fetchData();
        await fetchAllStats();
        if (detailData?.id === id) {
          await getDetail(id);
        }
        return true;
      } else {
        toast.error(result.message || "Gagal mengupdate perusahaan");
        return false;
      }
    } catch (error) {
      toast.error("Terjadi kesalahan saat menyimpan data");
      return false;
    } finally {
      setLoading(false);
    }
  };

  const deletePerusahaan = async (id: string) => {
    try {
      const result = await perusahaanService.delete(id);
      if (result.success) {
        toast.success(result.message || "Perusahaan berhasil dihapus");
        await fetchData();
        await fetchAllStats();
        if (detailData?.id === id) {
          setDetailData(null);
        }
        return true;
      } else {
        toast.error(result.message || "Gagal menghapus perusahaan");
        return false;
      }
    } catch (error) {
      toast.error("Terjadi kesalahan saat menghapus data");
      return false;
    }
  };

  const getAllStats = useCallback((): PerusahaanStats => {
    const totalLowongan = allData.reduce((acc, p) => acc + (p.total_lowongan || 0), 0);
    const totalLowonganAktif = allData.reduce((acc, p) => {
      const aktif = p.lowongan?.filter(l => l.is_active).length || 0;
      return acc + aktif;
    }, 0);
    
    return {
      total: allData.length,
      totalLowongan,
      totalLowonganAktif,
      rataRataLowongan: allData.length > 0 ? Math.round(totalLowongan / allData.length) : 0,
    };
  }, [allData]);

  const updateFilter = (key: string, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setCurrentPage(1);
  };

  const refresh = useCallback(() => {
    fetchData();
    fetchAllStats();
  }, [fetchData, fetchAllStats]);

  const clearDetail = useCallback(() => {
    setDetailData(null);
  }, []);

  return {
    data,
    loading,
    currentPage,
    totalPages,
    totalData,
    filters,
    stats: getAllStats(),
    statsLoading,
    detailData,
    detailLoading,
    setCurrentPage,
    updateFilter,
    createPerusahaan,
    updatePerusahaan,
    deletePerusahaan,
    refresh,
    getDetail,
    clearDetail,
  };
}