"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Bookmark,
  MapPin,
  Building2,
  Clock,
  Eye,
  Trash2,
  Calendar,
  DollarSign,
  Briefcase,
  ArrowLeft,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Swal from "sweetalert2";
import Navbar from "@/components/Navbar";

interface BookmarkItem {
  id: string;
  lowongan_id: string;
  dibuat_pada: string;
  lowongan: {
    id: string;
    judul: string;
    lokasi: string;
    deskripsi: string;
    gaji_minimal: number;
    gaji_maksimal: number;
    tipe_pekerjaan: string;
    tanggal_berakhir: string;
    perusahaan: {
      id: string;
      logo: string | null;
      nama: string;
    };
  };
}

export default function BookmarksPage() {
  const router = useRouter();
  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBookmarks();
  }, []);

  const loadBookmarks = async () => {
    try {
      const res = await fetch("/api/bookmarks");
      const json = await res.json();
      if (json.success) {
        setBookmarks(json.data);
      }
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const removeBookmark = async (bookmarkId: string, lowonganId: string) => {
    const result = await Swal.fire({
      title: "Hapus Bookmark?",
      text: "Lowongan akan dihapus dari daftar bookmark",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Ya, Hapus",
      cancelButtonText: "Batal",
    });

    if (result.isConfirmed) {
      try {
        const res = await fetch(`/api/bookmarks/${bookmarkId}`, {
          method: "DELETE",
        });
        const json = await res.json();

        if (json.success) {
          setBookmarks((prev) => prev.filter((item) => item.id !== bookmarkId));
          Swal.fire("Dihapus!", "Bookmark berhasil dihapus.", "success");
        }
      } catch (error) {
        Swal.fire("Error!", "Gagal menghapus bookmark.", "error");
      }
    }
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const formatRupiah = (amount: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const getCompanyInitials = (name: string) => {
    return name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-slate-50 py-8">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="animate-pulse space-y-4">
                <div className="h-8 bg-slate-200 rounded w-48" />
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="h-40 bg-slate-200 rounded-xl" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-slate-50 py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Tombol Back */}
            <Button
              variant="ghost"
              onClick={() => router.back()}
              className="mb-4 -ml-2 text-slate-600 hover:text-blue-600"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Kembali
            </Button>

            {/* Header */}
            <div className="flex items-center gap-3 mb-6">
              <Bookmark className="w-6 h-6 text-blue-600" />
              <h1 className="text-2xl font-bold text-slate-900">Bookmark Lowongan</h1>
              <Badge variant="secondary" className="ml-2">
                {bookmarks.length} Lowongan
              </Badge>
            </div>

            {/* Content */}
            {bookmarks.length === 0 ? (
              <Card className="text-center py-12">
                <CardContent>
                  <Bookmark className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                  <p className="text-slate-500 mb-2">Belum ada bookmark</p>
                  <p className="text-slate-400 text-sm">
                    Klik icon bookmark pada lowongan untuk menyimpannya
                  </p>
                  <Link href="/lowongan">
                    <Button className="mt-4">Lihat Lowongan</Button>
                  </Link>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {bookmarks.map((item) => (
                  <Card key={item.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-5">
                      <div className="flex gap-4">
                        {/* Logo */}
                        <Avatar className="h-14 w-14 border">
                          {item.lowongan.perusahaan.logo ? (
                            <AvatarImage src={item.lowongan.perusahaan.logo} />
                          ) : (
                            <AvatarFallback className="bg-blue-100 text-blue-600 font-semibold">
                              {getCompanyInitials(item.lowongan.perusahaan.nama)}
                            </AvatarFallback>
                          )}
                        </Avatar>

                        {/* Content */}
                        <div className="flex-1">
                          <div className="flex justify-between items-start">
                            <div>
                              <h3 className="font-semibold text-lg mb-1">
                                {item.lowongan.judul}
                              </h3>
                              <p className="text-slate-500 text-sm flex items-center gap-1">
                                <Building2 className="w-3 h-3" />
                                {item.lowongan.perusahaan.nama}
                              </p>
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeBookmark(item.id, item.lowongan_id)}
                              className="text-slate-400 hover:text-red-500"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>

                          <div className="flex flex-wrap gap-2 mt-3">
                            <Badge variant="secondary" className="text-xs">
                              <MapPin className="w-3 h-3 mr-1" />
                              {item.lowongan.lokasi}
                            </Badge>
                            <Badge variant="secondary" className="text-xs">
                              <Briefcase className="w-3 h-3 mr-1" />
                              {item.lowongan.tipe_pekerjaan}
                            </Badge>
                            <Badge variant="secondary" className="text-xs">
                              <DollarSign className="w-3 h-3 mr-1" />
                              {formatRupiah(item.lowongan.gaji_minimal)} -{" "}
                              {formatRupiah(item.lowongan.gaji_maksimal)}
                            </Badge>
                          </div>

                          <p className="text-slate-600 text-sm mt-2 line-clamp-2">
                            {item.lowongan.deskripsi}
                          </p>

                          <div className="flex justify-between items-center mt-3">
                            <div className="flex items-center gap-3 text-xs text-slate-400">
                              <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                Disimpan: {formatDate(item.dibuat_pada)}
                              </span>
                              {item.lowongan.tanggal_berakhir && (
                                <span className="flex items-center gap-1 text-orange-600">
                                  <Calendar className="w-3 h-3" />
                                  Deadline: {formatDate(item.lowongan.tanggal_berakhir)}
                                </span>
                              )}
                            </div>
                            <Link href={`/lowongan/${item.lowongan_id}`}>
                              <Button size="sm" variant="outline" className="gap-1">
                                <Eye className="w-3 h-3" />
                                Detail
                              </Button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}