// src/components/lowongan/ShareButton.tsx
'use client';

import { useState } from 'react';
import { Share2, Loader2 } from 'lucide-react';
import { Button } from "@/components/ui/button";
import Swal from 'sweetalert2';

interface ShareButtonProps {
  judul?: string;
  perusahaan?: string;
}

export function ShareButton({ judul, perusahaan }: ShareButtonProps) {
  const [isSharing, setIsSharing] = useState(false);

  const handleShare = async () => {
    setIsSharing(true);
    const url = window.location.href;
    const title = judul ? `Lowongan ${judul} di ${perusahaan}` : document.title;
    const text = `Lihat lowongan menarik ini: ${title}`;
    
    try {
      if (navigator.share) {
        await navigator.share({
          title: title,
          text: text,
          url: url,
        });
      } else {
        await navigator.clipboard.writeText(`${text}\n${url}`);
        Swal.fire({
          icon: 'success',
          title: 'Link Disalin!',
          text: 'Link lowongan telah disalin ke clipboard',
          timer: 1500,
          showConfirmButton: false,
        });
      }
    } catch (error) {
      if (error instanceof Error && error.name !== 'AbortError') {
        Swal.fire({
          icon: 'error',
          title: 'Gagal',
          text: 'Tidak dapat membagikan lowongan',
          confirmButtonColor: '#3085d6',
        });
      }
    } finally {
      setIsSharing(false);
    }
  };

  return (
    <Button 
      variant="outline" 
      onClick={handleShare}
      disabled={isSharing}
      className="flex-1 rounded-xl gap-2 h-11"
    >
      {isSharing ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : (
        <Share2 className="w-4 h-4" />
      )}
      {isSharing ? 'Memproses...' : 'Bagikan'}
    </Button>
  );
}