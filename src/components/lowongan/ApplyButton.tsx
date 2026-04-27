'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Briefcase, Loader2, FileText, AlertCircle } from 'lucide-react';
import { Button } from "@/components/ui/button";
import Swal from 'sweetalert2';
import type { SweetAlertIcon } from 'sweetalert2';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface ApplyButtonProps {
  jobId: string;
  isActive: boolean;
  judul?: string;
  perusahaan?: string;
}

export function ApplyButton({ jobId, isActive, judul, perusahaan }: ApplyButtonProps) {
  const [isApplying, setIsApplying] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const router = useRouter();

  const handleApplyClick = () => {
    setShowConfirm(true);
  };

  const showAlert = (type: SweetAlertIcon, message: string, description?: string) => {
    if (type === 'success') {
      Swal.fire({
        icon: type,
        title: message,
        text: description,
        confirmButtonColor: '#3085d6',
        confirmButtonText: 'OK',
        timer: 2000,
        showConfirmButton: false,
      });
    } else {
      Swal.fire({
        icon: type,
        title: message,
        text: description,
        confirmButtonColor: '#3085d6',
        confirmButtonText: 'OK',
      });
    }
  };

  const handleConfirmApply = async () => {
    setShowConfirm(false);
    setIsApplying(true);
    
    // Tampilkan loading alert
    Swal.fire({
      title: 'Memproses...',
      text: 'Sedang mengirim lamaran Anda',
      allowOutsideClick: false,
      allowEscapeKey: false,
      showConfirmButton: false,
      didOpen: () => {
        Swal.showLoading();
      },
    });
    
    try {
      const res = await fetch('/api/lamaran', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({ 
          lowongan_id: jobId,
        }),
      });
      
      const json = await res.json();
      
      // Tutup loading alert
      Swal.close();
      
      if (res.status === 401) {
        showAlert('error', 'Silakan login terlebih dahulu', 'Anda perlu login untuk melamar pekerjaan');
        return;
      }

      if (res.status === 403) {
        showAlert('error', 'Akses ditolak', json.message || "Anda tidak memiliki izin untuk melamar");
        return;
      }

      if (json.success) {
        showAlert('success', 'Berhasil Melamar!', `Lamaran Anda untuk posisi "${judul || 'ini'}" telah terkirim.`);
        
        // Refresh halaman setelah 2 detik
        setTimeout(() => {
          router.refresh();
        }, 2000);
      } else {
        if (json.message?.includes('sudah melamar')) {
          showAlert('warning', 'Sudah Melamar', 'Anda sudah melamar untuk lowongan ini');
        } else if (json.message?.includes('tidak aktif')) {
          showAlert('error', 'Lowongan Ditutup', 'Lowongan ini sudah tidak aktif');
        } else if (json.message?.includes('batas akhir')) {
          showAlert('error', 'Melewati Batas', 'Lowongan sudah melewati batas pendaftaran');
        } else {
          showAlert('error', 'Gagal Melamar', json.message || 'Silakan coba lagi nanti');
        }
      }
    } catch (error) {
      Swal.close();
      console.error("Apply error:", error);
      showAlert('error', 'Terjadi Kesalahan', 'Silakan cek koneksi internet Anda dan coba lagi');
    } finally {
      setIsApplying(false);
    }
  };

  const handleCancelApply = () => {
    setShowConfirm(false);
  };

  if (!isActive) {
    return (
      <Button 
        disabled 
        className="w-full rounded-xl h-11" 
        variant="outline"
      >
        <AlertCircle className="w-4 h-4 mr-2" />
        Lowongan Ditutup
      </Button>
    );
  }

  return (
    <>
      <Button 
        onClick={handleApplyClick}
        disabled={isApplying}
        className="w-full rounded-xl h-11 bg-primary hover:bg-primary/90 gap-2 shadow-md shadow-primary/20 transition-all duration-200"
      >
        {isApplying ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Memproses...
          </>
        ) : (
          <>
            <Briefcase className="w-4 h-4" />
            Lamar Sekarang
          </>
        )}
      </Button>

      {/* Confirmation Dialog */}
      <AlertDialog open={showConfirm} onOpenChange={setShowConfirm}>
        <AlertDialogContent className="rounded-xl max-w-md">
          <AlertDialogHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                <FileText className="w-5 h-5 text-blue-600" />
              </div>
              <AlertDialogTitle className="text-lg font-semibold">
                Konfirmasi Lamar
              </AlertDialogTitle>
            </div>
            <AlertDialogDescription asChild>
              <div className="text-sm text-slate-600 space-y-3">
                <div>Anda akan melamar untuk posisi:</div>
                <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                  <div className="font-semibold text-slate-900">{judul || 'Lowongan'}</div>
                  <div className="text-xs text-slate-500 mt-1">{perusahaan || 'Perusahaan'}</div>
                </div>
                <div className="bg-amber-50 p-3 rounded-lg mt-2">
                  <div className="text-xs text-amber-700 flex items-start gap-2">
                    <AlertCircle className="w-3 h-3 mt-0.5 flex-shrink-0" />
                    <span>Pastikan data diri dan CV Anda sudah lengkap sebelum melanjutkan.</span>
                  </div>
                </div>
                <div className="text-xs text-slate-500">
                  Dengan melamar, Anda menyetujui ketentuan yang berlaku.
                </div>
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="gap-2 mt-4">
            <AlertDialogCancel 
              onClick={handleCancelApply}
              className="rounded-lg"
            >
              Batal
            </AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleConfirmApply}
              className="rounded-lg bg-primary text-white hover:bg-primary/90"
            >
              Ya, Lamar Sekarang
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}