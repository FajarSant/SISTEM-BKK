'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { 
  AlertDialog, 
  AlertDialogAction, 
  AlertDialogCancel, 
  AlertDialogContent, 
  AlertDialogDescription, 
  AlertDialogFooter, 
  AlertDialogHeader, 
  AlertDialogTitle, 
  AlertDialogTrigger 
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

interface ApplyButtonProps {
  lowonganId: string;
  judulLowongan: string;
}

export function ApplyButton({ lowonganId, judulLowongan }: ApplyButtonProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const handleApply = async () => {
    try {
      setIsSubmitting(true);
      const res = await fetch('/api/lamaran', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lowongan_id: lowonganId }),
      });

      const json = await res.json();

      if (res.status === 401) {
        toast.error("Silakan login terlebih dahulu");
        router.push('/login');
        return;
      }

      if (json.success) {
        toast.success("Lamaran berhasil dikirim!");
        // Refresh or redirect if needed
      } else {
        toast.error(json.message || "Gagal mengirim lamaran");
      }
    } catch (error) {
      toast.error("Terjadi kesalahan sistem");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button className="w-full h-12 rounded-xl font-bold text-sm uppercase tracking-wide">
          Lamar Sekarang
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent className="rounded-xl">
        <AlertDialogHeader>
          <AlertDialogTitle>Konfirmasi Lamaran</AlertDialogTitle>
          <AlertDialogDescription>
            Apakah Anda yakin ingin melamar posisi <span className="font-bold text-foreground">{judulLowongan}</span>? 
            Pastikan profil dan data diri Anda sudah lengkap.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel className="rounded-lg">Batal</AlertDialogCancel>
          <AlertDialogAction 
            onClick={handleApply}
            className="rounded-lg bg-primary text-white"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Mengirim..." : "Ya, Kirim Lamaran"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
