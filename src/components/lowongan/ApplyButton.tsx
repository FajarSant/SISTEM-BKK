'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import {
  Send,
  AlertCircle,
  CheckCircle2,
  Loader2
} from "lucide-react";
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
        router.refresh();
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
        <Button className="w-full h-14 rounded-2xl font-black text-xs uppercase tracking-[0.15em] shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all group">
          <Send className="w-4 h-4 mr-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          Lamar Sekarang
        </Button>
      </AlertDialogTrigger>

      <AlertDialogContent className="rounded-[2rem] border-none p-8 max-w-[400px]">
        <AlertDialogHeader className="space-y-4">
          <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-2">
            <AlertCircle className="w-8 h-8 text-primary" />
          </div>
          <AlertDialogTitle className="text-2xl font-black text-center tracking-tight text-slate-900">
            Konfirmasi Lamaran
          </AlertDialogTitle>
          <AlertDialogDescription className="text-center text-slate-500 font-medium leading-relaxed">
            Apakah Anda yakin ingin melamar posisi <span className="font-bold text-primary">{judulLowongan}</span>?
            <br />
            Pastikan profil dan CV Anda sudah diperbarui.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter className="flex-col sm:flex-col gap-3 mt-6">
          <AlertDialogAction
            onClick={handleApply}
            className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 text-white font-bold transition-all"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Mengirim...
              </>
            ) : (
              "Ya, Kirim Lamaran"
            )}
          </AlertDialogAction>
          <AlertDialogCancel className="w-full h-12 rounded-xl border-none bg-slate-50 hover:bg-slate-100 text-slate-500 font-bold transition-all mt-0">
            Mungkin Nanti
          </AlertDialogCancel>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}