// src/components/lowongan/ShareButton.tsx
'use client';

import { useState } from 'react';
import { Share2, Loader2 } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { toast } from 'sonner';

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
    
    try {
      if (navigator.share) {
        await navigator.share({
          title: title,
          text: "Lihat lowongan menarik ini!",
          url: url,
        });
      } else {
        await navigator.clipboard.writeText(url);
        toast.success("Link lowongan telah disalin!", {
          description: "Silakan bagikan ke teman-teman Anda",
          duration: 3000,
        });
      }
    } catch (error) {
      if (error instanceof Error && error.name !== 'AbortError') {
        toast.error("Gagal membagikan lowongan");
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