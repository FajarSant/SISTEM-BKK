// src/hooks/useLowongan.ts
import { useState, useEffect, useCallback } from "react";
import { toast } from "sonner";
import { lowonganService } from "@/services/lowonganService";
import { Lowongan, LowonganFormData, LowonganStats } from "@/types/lowongan";

export function useLowongan() {
  const [data, setData] = useState<Lowongan[]>([]);
  const [allData, setAllData] = useState<Lowongan[]>([]);
  const [detailData, setDetailData] = useState<Lowongan | null>(null);
  const [loading, setLoading] = useState(true);
  const [detailLoading, setDetailLoading] = useState(false);
  const [statsLoading, setStatsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalData, setTotalData] = useState(0);
  const [filters, setFilters] = useState({
    search: "",
    tipe: "",
    status: "",
  });

  const fetchAllStats = useCallback(async () => {
    setStatsLoading(true);
    try {
      const result = await lowonganService.fetchAllStats();
      if (result.success && result.data) {
        setAllData(result.data);
      }
    } catch (error) {
      console.error("Error fetching stats:", error);
    } finally {
      setStatsLoading(false);
    }
  }, []);

// src/hooks/useLowongan.ts
// Perbaiki bagian fetchData

// src/hooks/useLowongan.ts
const fetchData = useCallback(async () => {
  setLoading(true);
  try {
    const params: any = {
      page: currentPage,
      limit: 10,
    };
    
    // Search filter
    if (filters.search && filters.search.trim() !== "") {
      params.search = filters.search;
    }
    
    // Tipe pekerjaan filter
    if (filters.tipe && filters.tipe !== "") {
      params.tipe = filters.tipe;
    }
    
    // Status filter - penting untuk mengirim nilai yang benar
    if (filters.status && filters.status !== "") {
      params.status = filters.status;
    }
    
    console.log("Fetching with params:", params); // Debugging
    
    const result = await lowonganService.fetchAll(params);
    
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
  const getDetail = useCallback(async (id: string): Promise<Lowongan | null> => {
    setDetailLoading(true);
    try {
      const result = await lowonganService.getById(id);
      
      if (result.success && result.data) {
        setDetailData(result.data);
        return result.data;
      } else {
        toast.error(result.message || "Gagal mengambil detail lowongan");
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

  const createLowongan = async (formData: Partial<LowonganFormData>) => {
    setLoading(true);
    try {
      const result = await lowonganService.create(formData);
      if (result.success) {
        toast.success(result.message || "Lowongan berhasil ditambahkan");
        await fetchData();
        await fetchAllStats();
        return true;
      } else {
        toast.error(result.message || "Gagal menambahkan lowongan");
        return false;
      }
    } catch (error) {
      toast.error("Terjadi kesalahan saat menyimpan data");
      return false;
    } finally {
      setLoading(false);
    }
  };

  const updateLowongan = async (id: string, formData: Partial<LowonganFormData>) => {
    setLoading(true);
    try {
      const result = await lowonganService.update(id, formData);
      if (result.success) {
        toast.success(result.message || "Lowongan berhasil diupdate");
        await fetchData();
        await fetchAllStats();
        if (detailData?.id === id) {
          await getDetail(id);
        }
        return true;
      } else {
        toast.error(result.message || "Gagal mengupdate lowongan");
        return false;
      }
    } catch (error) {
      toast.error("Terjadi kesalahan saat menyimpan data");
      return false;
    } finally {
      setLoading(false);
    }
  };

  const deleteLowongan = async (id: string) => {
    try {
      const result = await lowonganService.delete(id);
      if (result.success) {
        toast.success(result.message || "Lowongan berhasil dihapus");
        await fetchData();
        await fetchAllStats();
        if (detailData?.id === id) {
          setDetailData(null);
        }
        return true;
      } else {
        toast.error(result.message || "Gagal menghapus lowongan");
        return false;
      }
    } catch (error) {
      toast.error("Terjadi kesalahan saat menghapus data");
      return false;
    }
  };

  const getAllStats = useCallback((): LowonganStats => {
    const rataRataGaji = allData.length > 0
      ? Math.round(
          allData
            .filter((l) => l.gaji_minimal && l.gaji_maksimal)
            .reduce((acc, l) => acc + ((l.gaji_minimal! + l.gaji_maksimal!) / 2), 0) /
          Math.max(allData.filter((l) => l.gaji_minimal && l.gaji_maksimal).length, 1)
        )
      : 0;

    return {
      total: allData.length,
      aktif: allData.filter((l) => l.is_active).length,
      nonaktif: allData.filter((l) => !l.is_active).length,
      fulltime: allData.filter((l) => l.tipe_pekerjaan === "FULLTIME").length,
      parttime: allData.filter((l) => l.tipe_pekerjaan === "PARTTIME").length,
      magang: allData.filter((l) => l.tipe_pekerjaan === "MAGANG").length,
      freelance: allData.filter((l) => l.tipe_pekerjaan === "FREELANCE").length,
      kontrak: allData.filter((l) => l.tipe_pekerjaan === "KONTRAK").length,
      rataRataGaji,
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
    createLowongan,
    updateLowongan,
    deleteLowongan,
    refresh,
    getDetail,
    clearDetail,
  };
}