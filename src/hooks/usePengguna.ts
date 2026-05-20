import { useState, useEffect, useCallback } from "react";
import { toast } from "sonner";
import { penggunaService } from "@/services/penggunaService";
import { Pengguna, PenggunaFormData, PenggunaStats } from "@/types/index";

export function usePengguna() {
  const [data, setData] = useState<Pengguna[]>([]);
  const [allData, setAllData] = useState<Pengguna[]>([]); // Data lengkap untuk statistik
  const [loading, setLoading] = useState(true);
  const [statsLoading, setStatsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalData, setTotalData] = useState(0);
  const [filters, setFilters] = useState({
    search: "",
    peran: "",
    status: "",
    angkatan: "",
  });

  // Fetch ALL data untuk statistik (tanpa pagination dan filter)
  const fetchAllData = useCallback(async () => {
    setStatsLoading(true);
    try {
      // Ambil semua data tanpa limit untuk statistik
      const result = await penggunaService.fetchAll({
        page: 1,
        limit: 9999, // Ambil semua data
      });

      if (result.success && result.data) {
        setAllData(result.data);
      }
    } catch (error) {
      console.error("Error fetching all data:", error);
    } finally {
      setStatsLoading(false);
    }
  }, []);

  // Fetch data dengan pagination dan filter untuk tabel
 // src/hooks/usePengguna.ts
// Bagian fetchData - pastikan status dikirim sebagai parameter yang benar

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
    
    // Role filter - parameter 'peran'
    if (filters.peran && filters.peran !== "") {
      params.peran = filters.peran;
    }
    
    // Status filter - parameter 'status' (ini yang penting!)
    if (filters.status && filters.status !== "") {
      params.status = filters.status;
    }
    
    // Angkatan filter - parameter 'angkatan'
    if (filters.angkatan && filters.angkatan !== "") {
      params.angkatan = filters.angkatan;
    }

    console.log("Fetching with params:", params); // Untuk debugging

    const result = await penggunaService.fetchAll(params);

    if (result.success && result.data) {
      setData(result.data);
      setTotalData(result.pagination?.total || 0);
      setTotalPages(result.pagination?.totalPages || 1);
    } else {
      if (result.error) {
        toast.error(result.error);
      }
    }
  } catch (error) {
    console.error("Error fetching data:", error);
    toast.error("Terjadi kesalahan saat mengambil data");
  } finally {
    setLoading(false);
  }
}, [currentPage, filters]);

  // Initial fetch dan refresh data
  useEffect(() => {
    fetchData();
    fetchAllData();
  }, [fetchData, fetchAllData]);

  const createPengguna = async (formData: Partial<PenggunaFormData>) => {
    setLoading(true);
    try {
      const result = await penggunaService.create(formData);
      if (result.success) {
        toast.success("Pengguna berhasil ditambahkan");
        await fetchData(); // Refresh data tabel
        await fetchAllData(); // Refresh data statistik
        return true;
      } else {
        toast.error(result.error || "Gagal menambahkan pengguna");
        return false;
      }
    } catch (error) {
      toast.error("Terjadi kesalahan saat menyimpan data");
      return false;
    } finally {
      setLoading(false);
    }
  };

  const updatePengguna = async (id: string, formData: Partial<PenggunaFormData>) => {
    setLoading(true);
    try {
      const result = await penggunaService.update(id, formData);
      if (result.success) {
        toast.success("Pengguna berhasil diupdate");
        await fetchData(); // Refresh data tabel
        await fetchAllData(); // Refresh data statistik
        return true;
      } else {
        toast.error(result.error || "Gagal mengupdate pengguna");
        return false;
      }
    } catch (error) {
      toast.error("Terjadi kesalahan saat menyimpan data");
      return false;
    } finally {
      setLoading(false);
    }
  };

  const deletePengguna = async (id: string) => {
    try {
      const result = await penggunaService.delete(id);
      if (result.success) {
        toast.success("Pengguna berhasil dihapus");
        await fetchData(); // Refresh data tabel
        await fetchAllData(); // Refresh data statistik
        return true;
      } else {
        toast.error(result.error || "Gagal menghapus pengguna");
        return false;
      }
    } catch (error) {
      toast.error("Terjadi kesalahan saat menghapus data");
      return false;
    }
  };

  // Statistik berdasarkan SELURUH data (dari allData)
  const getAllStats = (): PenggunaStats => {
    return {
      total: allData.length,
      aktif: allData.filter((p) => p.is_active).length,
      nonaktif: allData.filter((p) => !p.is_active).length,
      siswa: allData.filter((p) => p.peran === "siswa").length,
      alumni: allData.filter((p) => p.peran === "alumni").length,
      admin: allData.filter((p) => p.peran === "admin").length,
      bekerja: allData.filter((p) => p.status_saat_ini === "BEKERJA").length,
      kuliah: allData.filter((p) => p.status_saat_ini === "KULIAH").length,
      sekolah: allData.filter((p) => p.status_saat_ini === "SEKOLAH").length,
      menganggur: allData.filter((p) => p.status_saat_ini === "MENGANGGUR").length,
      magang: allData.filter((p) => p.status_saat_ini === "MAGANG").length,
    };
  };

  // Statistik berdasarkan data yang tampil di tabel (opsional)
  const getCurrentStats = (): PenggunaStats => {
    return {
      total: data.length,
      aktif: data.filter((p) => p.is_active).length,
      nonaktif: data.filter((p) => !p.is_active).length,
      siswa: data.filter((p) => p.peran === "siswa").length,
      alumni: data.filter((p) => p.peran === "alumni").length,
      admin: data.filter((p) => p.peran === "admin").length,
      bekerja: data.filter((p) => p.status_saat_ini === "BEKERJA").length,
      kuliah: data.filter((p) => p.status_saat_ini === "KULIAH").length,
      sekolah: data.filter((p) => p.status_saat_ini === "SEKOLAH").length,
      menganggur: data.filter((p) => p.status_saat_ini === "MENGANGGUR").length,
      magang: data.filter((p) => p.status_saat_ini === "MAGANG").length,
    };
  };

  const updateFilter = (key: string, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setCurrentPage(1);
  };

  const refresh = useCallback(() => {
    fetchData();
    fetchAllData();
  }, [fetchData, fetchAllData]);

  return {
    // Data untuk tabel
    data,
    loading,
    currentPage,
    totalPages,
    totalData,
    filters,
    
    // Statistik dari seluruh data
    stats: getAllStats(),
    statsLoading,
    
    // Statistik dari data tabel (jika diperlukan)
    currentStats: getCurrentStats(),
    
    // Actions
    setCurrentPage,
    updateFilter,
    createPengguna,
    updatePengguna,
    deletePengguna,
    refresh,
  };
}