// components/home/StudyTrackerTable.tsx
"use client";

import { useState, useEffect } from "react";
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
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

// Types
interface StudyTrackerData {
  id: string;
  nisn: string;
  nama: string;
  email: string;
  angkatan: number | null;
  jurusan: string | null;
  status_saat_ini: string;
}

interface ApiResponse {
  success: boolean;
  data: StudyTrackerData[];
  pagination: {
    total: number;
    totalPages: number;
  };
}

const getInitials = (name: string) => {
  if (!name) return "??";
  return name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
};

const getStatusBadge = (status: string) => {
  const statusMap: Record<
    string,
    {
      label: string;
      variant: "default" | "secondary" | "destructive" | "outline";
    }
  > = {
    BEKERJA: { label: "Bekerja", variant: "default" },
    KULIAH: { label: "Kuliah", variant: "default" },
    SEKOLAH: { label: "Sekolah", variant: "secondary" },
    MENGANGGUR: { label: "Menganggur", variant: "destructive" },
    MAGANG: { label: "Magang", variant: "outline" },
  };

  const config = statusMap[status] || { label: status, variant: "secondary" };
  return <Badge variant={config.variant}>{config.label}</Badge>;
};

export function StudyTrackerTable() {
  const [data, setData] = useState<StudyTrackerData[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalData, setTotalData] = useState(0);

  const fetchData = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: currentPage.toString(),
        limit: "10",
        sort: "angkatan_desc", // Tambahkan parameter sort ke API
      });

      const response = await fetch(`/api/riwayat-status?${params}`);

      if (response.status === 401) {
        window.location.href = "/login";
        return;
      }

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result: ApiResponse = await response.json();

      if (result.success) {
        // Pastikan data diurutkan dari angkatan terbaru ke terlama
        const sortedData = [...result.data].sort((a, b) => {
          const angkatanA = a.angkatan || 0;
          const angkatanB = b.angkatan || 0;
          // Descending: terbaru ke terlama
          return angkatanB - angkatanA;
        });
        
        setData(sortedData);
        setTotalData(result.pagination.total);
        setTotalPages(result.pagination.totalPages);
      }
    } catch (error) {
      console.error("Error fetching study tracker data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [currentPage]);

  if (loading) return <StudyTrackerSkeleton />;

  return (
    <div className="space-y-4">
      {/* Table */}
      <div className="rounded-lg border overflow-hidden">
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow>
              <TableHead className="w-[250px]">Pengguna</TableHead>
              <TableHead className="w-[100px]">Angkatan</TableHead>
              <TableHead>Jurusan</TableHead>
              <TableHead className="w-[120px]">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((pengguna, index) => (
              <TableRow
                key={pengguna.id}
                className="hover:bg-muted/30 transition-colors"
              >
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-500 text-white text-sm">
                        {getInitials(pengguna.nama)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-foreground">
                        {pengguna.nama}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {pengguna.email}
                      </p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <span className="text-sm font-medium">
                    {pengguna.angkatan || "-"}
                  </span>
                </TableCell>
                <TableCell>
                  <span className="text-sm">{pengguna.jurusan || "-"}</span>
                </TableCell>
                <TableCell>
                  {getStatusBadge(pengguna.status_saat_ini)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      {totalData > 0 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-sm text-muted-foreground">
            Menampilkan {data.length} dari {totalData} data
          </div>
          <div className="flex gap-2">
            <button
              className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-8 w-8"
              onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-1">
              <span className="text-sm text-muted-foreground">Halaman</span>
              <Badge variant="secondary" className="font-mono">
                {currentPage}
              </Badge>
              <span className="text-sm text-muted-foreground">
                dari {totalPages}
              </span>
            </div>
            <button
              className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-8 w-8"
              onClick={() =>
                setCurrentPage((prev) => Math.min(totalPages, prev + 1))
              }
              disabled={currentPage === totalPages}
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Empty State */}
      {!loading && data.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">Tidak ada data yang ditemukan</p>
        </div>
      )}
    </div>
  );
}

function StudyTrackerSkeleton() {
  return (
    <div className="space-y-4">
      <div className="rounded-lg border">
        <div className="space-y-2 p-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="flex items-center gap-4">
              <Skeleton className="h-10 w-10 rounded-full" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-3 w-48" />
              </div>
              <Skeleton className="h-5 w-20" />
              <Skeleton className="h-5 w-32" />
              <Skeleton className="h-5 w-24" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}