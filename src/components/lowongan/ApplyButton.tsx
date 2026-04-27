// src/components/lowongan/ApplyButton.tsx
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Briefcase, Loader2, FileText, AlertCircle, ExternalLink, CheckCircle } from 'lucide-react';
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
  websitePerusahaan?: string | null;
  emailPerusahaan?: string | null;
}

export function ApplyButton({ 
  jobId, 
  isActive, 
  judul, 
  perusahaan, 
  websitePerusahaan,
  emailPerusahaan 
}: ApplyButtonProps) {
  const [isApplying, setIsApplying] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [hasApplied, setHasApplied] = useState(false);
  const [applicationStatus, setApplicationStatus] = useState<string | null>(null);
  const router = useRouter();

  // Cek apakah sudah pernah melamar
  useEffect(() => {
    const checkApplication = async () => {
      try {
        const res = await fetch(`/api/lamaran?lowongan_id=${jobId}`, {
          credentials: 'include',
        });
        const json = await res.json();
        
        if (json.success && json.data && json.data.length > 0) {
          const application = json.data[0];
          setHasApplied(true);
          setApplicationStatus(application.status);
        }
      } catch (error) {
        console.error("Error checking application:", error);
      }
    };
    
    if (isActive) {
      checkApplication();
    }
  }, [jobId, isActive]);

  const handleApplyClick = () => {
    if (hasApplied) {
      // Tampilkan informasi sudah melamar
      let statusMessage = '';
      let statusIcon = '';
      let statusColor = '';
      
      switch (applicationStatus) {
        case 'DIPROSES':
          statusMessage = 'Lamaran Anda sedang diproses oleh perusahaan.';
          statusIcon = '⏳';
          statusColor = '#f59e0b';
          break;
        case 'DITERIMA':
          statusMessage = 'Selamat! Lamaran Anda telah diterima. Perusahaan akan segera menghubungi Anda.';
          statusIcon = '🎉';
          statusColor = '#10b981';
          break;
        case 'DITOLAK':
          statusMessage = 'Mohon maaf, lamaran Anda belum berhasil. Tetap semangat dan coba lowongan lainnya!';
          statusIcon = '😔';
          statusColor = '#ef4444';
          break;
        default:
          statusMessage = 'Anda sudah melamar untuk lowongan ini.';
          statusIcon = 'ℹ️';
          statusColor = '#3b82f6';
      }
      
      Swal.fire({
        icon: 'info',
        title: 'Anda Sudah Melamar',
        html: `
          <div class="text-left">
            <p class="mb-3">${statusMessage}</p>
            <div class="bg-${applicationStatus === 'DITERIMA' ? 'green' : applicationStatus === 'DITOLAK' ? 'red' : 'blue'}-50 p-3 rounded-lg mt-2">
              <div class="flex items-center gap-2">
                <span class="text-xl">${statusIcon}</span>
                <span class="text-sm font-semibold">Status: ${applicationStatus}</span>
              </div>
            </div>
            ${websitePerusahaan ? `
              <div class="mt-3 p-3 bg-blue-50 rounded-lg">
                <p class="text-sm text-blue-800 mb-2">💡 Informasi Tambahan:</p>
                <p class="text-sm text-blue-700">Kunjungi website perusahaan untuk informasi lebih lanjut:</p>
                <a href="${websitePerusahaan}" target="_blank" rel="noopener noreferrer" 
                   class="inline-flex items-center gap-1 mt-2 text-blue-600 hover:text-blue-800 underline">
                  ${websitePerusahaan} <ExternalLink class="w-3 h-3" />
                </a>
              </div>
            ` : emailPerusahaan ? `
              <div class="mt-3 p-3 bg-blue-50 rounded-lg">
                <p class="text-sm text-blue-800 mb-2">💡 Informasi Tambahan:</p>
                <p class="text-sm text-blue-700">Hubungi perusahaan via email:</p>
                <p class="text-sm font-mono mt-1">${emailPerusahaan}</p>
              </div>
            ` : ''}
          </div>
        `,
        confirmButtonText: 'OK',
        confirmButtonColor: '#3085d6',
      });
      return;
    }
    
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

  const openWebsite = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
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
        setHasApplied(true);
        setApplicationStatus('DIPROSES');
        
        // Jika berhasil melamar, tanyakan apakah ingin mengunjungi website perusahaan
        const result = await Swal.fire({
          icon: 'success',
          title: 'Berhasil Melamar!',
          html: `
            <p>Lamaran Anda untuk posisi "<strong>${judul || 'ini'}</strong>" telah terkirim.</p>
            <div class="mt-3 p-3 bg-green-50 rounded-lg">
              <p class="text-sm text-green-800">✅ Status: DIPROSES</p>
              <p class="text-xs text-green-600 mt-1">Perusahaan akan segera memproses lamaran Anda.</p>
            </div>
            ${websitePerusahaan ? `
              <div class="mt-4 p-3 bg-blue-50 rounded-lg">
                <p class="text-sm text-blue-800 mb-2">💡 Tips:</p>
                <p class="text-sm text-blue-700">Kunjungi website perusahaan untuk melengkapi lamaran Anda:</p>
                <a href="${websitePerusahaan}" target="_blank" rel="noopener noreferrer" 
                   class="inline-flex items-center gap-1 mt-2 text-blue-600 hover:text-blue-800 underline">
                  ${websitePerusahaan} <ExternalLink class="w-3 h-3" />
                </a>
              </div>
            ` : emailPerusahaan ? `
              <div class="mt-4 p-3 bg-blue-50 rounded-lg">
                <p class="text-sm text-blue-800 mb-2">💡 Tips:</p>
                <p class="text-sm text-blue-700">Kirimkan CV Anda melalui email ke:</p>
                <p class="text-sm font-mono mt-1">${emailPerusahaan}</p>
              </div>
            ` : ''}
          `,
          confirmButtonText: websitePerusahaan ? 'Kunjungi Website' : 'Lihat Lamaran Saya',
          showCancelButton: true,
          cancelButtonText: 'Tutup',
          confirmButtonColor: '#3085d6',
          cancelButtonColor: '#6c757d',
        });

        if (result.isConfirmed) {
          if (websitePerusahaan) {
            openWebsite(websitePerusahaan);
          } else {
            router.push('/lamaran-saya');
          }
        }
      } else {
        if (json.message?.includes('sudah melamar')) {
          Swal.fire({
            icon: 'warning',
            title: 'Sudah Melamar',
            html: `
              <p>Anda sudah melamar untuk lowongan ini.</p>
              <div class="mt-3 p-3 bg-${applicationStatus === 'DITERIMA' ? 'green' : applicationStatus === 'DITOLAK' ? 'red' : 'blue'}-50 rounded-lg">
                <p class="text-sm font-semibold">Status: ${applicationStatus || 'DIPROSES'}</p>
              </div>
              ${websitePerusahaan ? `
                <div class="mt-3 p-3 bg-blue-50 rounded-lg">
                  <p class="text-sm">Kunjungi website perusahaan untuk informasi lebih lanjut:</p>
                  <a href="${websitePerusahaan}" target="_blank" class="text-blue-600 underline text-sm">${websitePerusahaan}</a>
                </div>
              ` : ''}
            `,
            confirmButtonText: 'OK',
            confirmButtonColor: '#3085d6',
          });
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

  if (hasApplied) {
    return (
      <Button 
        onClick={handleApplyClick}
        className="w-full rounded-xl h-11 bg-green-600 hover:bg-green-700 gap-2 shadow-md shadow-green-600/20 transition-all duration-200"
      >
        <CheckCircle className="w-4 h-4" />
        Sudah Melamar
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
                {websitePerusahaan && (
                  <div className="bg-blue-50 p-3 rounded-lg mt-2">
                    <div className="text-xs text-blue-700 flex items-start gap-2">
                      <ExternalLink className="w-3 h-3 mt-0.5 flex-shrink-0" />
                      <span>Setelah melamar, Anda akan diarahkan ke website perusahaan untuk melengkapi aplikasi.</span>
                    </div>
                  </div>
                )}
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