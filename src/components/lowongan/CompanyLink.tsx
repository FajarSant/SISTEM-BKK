// src/components/lowongan/CompanyLink.tsx
'use client';

import { useRouter } from 'next/navigation';
import { ExternalLink } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

interface CompanyLinkProps {
  companyId: string;
  companyName: string;
}

export function CompanyLink({ companyId, companyName }: CompanyLinkProps) {
  const router = useRouter();

  const handleNavigate = () => {
    router.push(`/perusahaan/${companyId}`);
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <button className="text-xs font-semibold text-primary hover:underline flex items-center gap-1 mt-1 transition-colors">
          Lihat Profil Perusahaan
          <ExternalLink className="w-3 h-3" />
        </button>
      </AlertDialogTrigger>
      <AlertDialogContent className="rounded-xl">
        <AlertDialogHeader>
          <AlertDialogTitle>Pindah ke Profil Perusahaan?</AlertDialogTitle>
          <AlertDialogDescription>
            Anda akan diarahkan ke halaman profil {companyName} untuk melihat informasi lebih lengkap.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel className="rounded-lg">Batal</AlertDialogCancel>
          <AlertDialogAction 
            onClick={handleNavigate}
            className="rounded-lg bg-primary text-white hover:bg-primary/90"
          >
            Lanjutkan
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}