// src/components/lowongan/JobActions.tsx
'use client';

import { useState, useEffect } from 'react';
import { Bookmark, Share2, Check, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from "@/components/ui/button";

interface JobActionsProps {
  lowonganId: string;
  judul: string;
  perusahaan: string;
  lokasi: string;
}

export function JobActions({ lowonganId, judul, perusahaan, lokasi }: JobActionsProps) {
  const [isSaving, setIsSaving] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isSharing, setIsSharing] = useState(false);

  // Cek status bookmark saat komponen mount
  useEffect(() => {
    const checkBookmark = async () => {
      try {
        const res = await fetch(`/api/bookmarks/check?lowongan_id=${lowonganId}`);
        const json = await res.json();
        if (json.success) {
          setIsBookmarked(json.isBookmarked);
        }
      } catch (error) {
        console.error("Error checking bookmark:", error);
      }
    };
    checkBookmark();
  }, [lowonganId]);

  const handleSave = async () => {
    try {
      setIsSaving(true);
      const res = await fetch('/api/bookmarks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lowongan_id: lowonganId }),
      });
      
      const json = await res.json();
      
      if (res.status === 401) {
        toast.error("Silakan login terlebih dahulu");
        return;
      }

      if (json.success) {
        setIsBookmarked(json.action === 'added');
        toast.success(json.action === 'added' ? "Tersimpan di favorit" : "Dihapus dari favorit");
      }
    } catch (error) {
      toast.error("Gagal memproses");
    } finally {
      setIsSaving(false);
    }
  };

  const handleShare = async () => {
    setIsSharing(true);
    const text = `${judul} di ${perusahaan} - ${lokasi}`;
    const url = window.location.href;
    
    try {
      if (navigator.share) {
        await navigator.share({
          title: judul,
          text: text,
          url: url,
        });
      } else {
        await navigator.clipboard.writeText(`${text}\n${url}`);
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
    <div className="grid grid-cols-2 gap-3">
      <Button 
        variant="outline" 
        onClick={handleSave}
        disabled={isSaving}
        className="h-11 rounded-xl gap-2 text-sm font-medium"
      >
        {isSaving ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current text-primary' : ''}`} />
        )}
        {isSaving ? 'Memproses...' : (isBookmarked ? 'Tersimpan' : 'Simpan Lowongan')}
      </Button>
      
      <Button 
        variant="outline" 
        onClick={handleShare}
        disabled={isSharing}
        className="h-11 rounded-xl gap-2 text-sm font-medium"
      >
        {isSharing ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <Share2 className="w-4 h-4" />
        )}
        {isSharing ? 'Memproses...' : 'Bagikan'}
      </Button>
    </div>
  );
}