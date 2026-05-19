// hooks/useDashboardData.ts
import { useState, useEffect, useCallback } from "react";
import { toast } from "sonner";

interface DashboardData {
  user: any;
  stats: {
    totalLamaran: number;
    diterima: number;
    diproses: number;
    ditinjau: number;
    ditolak: number;
    interview: number;
    bookmarks: number;
    totalLowongan: number;
  };
  applications: any[];
  recommendations: any[];
}

export function useDashboardData() {
  const [data, setData] = useState<DashboardData>({
    user: null,
    stats: {
      totalLamaran: 0,
      diterima: 0,
      diproses: 0,
      ditinjau: 0,
      ditolak: 0,
      interview: 0,
      bookmarks: 0,
      totalLowongan: 0,
    },
    applications: [],
    recommendations: [],
  });
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchStats = async () => {
    const response = await fetch("/api/dashboard/stats");
    const result = await response.json();
    if (result.success) {
      setData(prev => ({
        ...prev,
        user: result.data.user,
        stats: result.data.stats,
      }));
    } else {
      toast.error(result.error || "Gagal memuat statistik");
    }
  };

  const fetchApplications = async () => {
    const response = await fetch("/api/dashboard/applications");
    const result = await response.json();
    if (result.success) {
      setData(prev => ({ ...prev, applications: result.data }));
    } else {
      toast.error(result.error || "Gagal memuat lamaran");
    }
  };

  const fetchRecommendations = async () => {
    const response = await fetch("/api/dashboard/recommendations");
    const result = await response.json();
    if (result.success) {
      setData(prev => ({ ...prev, recommendations: result.data }));
    } else {
      toast.error(result.error || "Gagal memuat rekomendasi");
    }
  };

  const fetchAllData = useCallback(async () => {
    setLoading(true);
    await Promise.all([
      fetchStats(),
      fetchApplications(),
      fetchRecommendations(),
    ]);
    setLoading(false);
  }, []);

  const refreshData = useCallback(async () => {
    setRefreshing(true);
    await fetchAllData();
    setRefreshing(false);
    toast.success("Data berhasil diperbarui");
  }, [fetchAllData]);

  useEffect(() => {
    fetchAllData();
  }, [fetchAllData]);

  return {
    ...data,
    loading,
    refreshing,
    refreshData,
  };
}