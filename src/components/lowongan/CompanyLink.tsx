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

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <button className="text-xs font-semibold text-primary hover:underline flex items-center mt-1">
          Kunjungi Profil <ExternalLink className="w-3 h-3 ml-1" />
        </button>
      </AlertDialogTrigger>
      <AlertDialogContent className="rounded-xl">
        <AlertDialogHeader>
          <AlertDialogTitle>Pindah ke Profil Perusahaan?</AlertDialogTitle>
          <AlertDialogDescription>
            Anda akan diarahkan ke halaman profil {companyName}.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel className="rounded-lg">Batal</AlertDialogCancel>
          <AlertDialogAction 
            onClick={() => router.push(`/perusahaan/${companyId}`)}
            className="rounded-lg bg-primary text-white"
          >
            Lanjutkan
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
