'use client';

import { useState } from 'react';
import { Bookmark, Share2 } from 'lucide-react';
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

  const handleSave = async () => {
    try {
      setIsSaving(true);
      const res = await fetch('/api/bookmarks', {
        method: 'POST',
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
    const text = `Lowongan ${judul} di ${perusahaan} (${lokasi}). Cek di BKK SMK: ${window.location.href}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: judul, text, url: window.location.href });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        toast.success("Link disalin!");
      }
    } catch (err) {}
  };

  return (
    <div className="grid grid-cols-2 gap-2 mt-4">
      <Button 
        variant="outline" 
        onClick={handleSave}
        disabled={isSaving}
        className="h-10 rounded-lg text-xs font-bold"
      >
        <Bookmark className={`w-4 h-4 mr-2 ${isBookmarked ? 'fill-current' : ''}`} /> 
        {isBookmarked ? 'Tersimpan' : 'Simpan'}
      </Button>
      <Button 
        variant="outline" 
        onClick={handleShare}
        className="h-10 rounded-lg text-xs font-bold"
      >
        <Share2 className="w-4 h-4 mr-2" /> Bagikan
      </Button>
    </div>
  );
}
