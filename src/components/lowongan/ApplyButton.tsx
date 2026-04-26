// src/components/lowongan/ApplyButton.tsx
'use client';

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import Swal from "sweetalert2";

interface ApplyButtonProps {
  jobId: number;
  isActive: boolean;
}

export function ApplyButton({ jobId, isActive }: ApplyButtonProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [user, setUser] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    // Check user from localStorage
    try {
      const stored = localStorage.getItem("auth-storage");
      if (stored) {
        const parsed = JSON.parse(stored);
        setUser(parsed.state?.user);
      }
    } catch (error) {
      console.error("Failed to get user:", error);
    }
  }, []);

  const handleApply = async () => {
    if (!user) {
      const result = await Swal.fire({
        title: "Perlu Login",
        text: "Anda harus login terlebih dahulu untuk melamar pekerjaan",
        icon: "info",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Login Sekarang",
        cancelButtonText: "Batal",
      });

      if (result.isConfirmed) {
        router.push("/login");
      }
      return;
    }

    if (!isActive) {
      await Swal.fire({
        title: "Lowongan Ditutup",
        text: "Lowongan ini sudah tidak aktif atau melewati batas pendaftaran",
        icon: "error",
        confirmButtonColor: "#3085d6",
      });
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("/api/lamaran", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lowongan_id: jobId }),
      });

      const data = await response.json();

      if (data.success) {
        await Swal.fire({
          title: "Berhasil!",
          text: "Lamaran Anda telah dikirim. Silakan pantau statusnya di dashboard.",
          icon: "success",
          confirmButtonColor: "#3085d6",
        });
        router.push("/dashboard/lamaran");
      } else {
        await Swal.fire({
          title: "Gagal!",
          text: data.message || "Gagal mengirim lamaran. Silakan coba lagi.",
          icon: "error",
          confirmButtonColor: "#3085d6",
        });
      }
    } catch (error) {
      await Swal.fire({
        title: "Error!",
        text: "Terjadi kesalahan pada server. Silakan coba lagi nanti.",
        icon: "error",
        confirmButtonColor: "#3085d6",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Button
      onClick={handleApply}
      disabled={isLoading || !isActive}
      className="w-full rounded-xl font-semibold text-base h-12 gap-2"
    >
      {isLoading ? (
        <>
          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
          Memproses...
        </>
      ) : (
        <>
          <Briefcase className="w-4 h-4" />
          Lamar Sekarang
        </>
      )}
    </Button>
  );
}