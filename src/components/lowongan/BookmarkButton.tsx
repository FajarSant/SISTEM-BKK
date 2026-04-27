// src/components/lowongan/BookmarkButton.tsx
'use client';

import { useState, useEffect } from 'react';
import { Bookmark, Loader2 } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { toast } from 'sonner';

interface BookmarkButtonProps {
  jobId: string;
}

export function BookmarkButton({ jobId }: BookmarkButtonProps) {
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Cek status bookmark
  useEffect(() => {
    const checkBookmark = async () => {
      try {
        const res = await fetch(`/api/bookmarks/check?lowongan_id=${jobId}`);
        const json = await res.json();
        if (json.success) {
          setIsBookmarked(json.isBookmarked);
        }
      } catch (error) {
        console.error("Error checking bookmark:", error);
      }
    };
    checkBookmark();
  }, [jobId]);

  const handleBookmark = async () => {
    try {
      setIsLoading(true);
      const res = await fetch('/api/bookmarks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lowongan_id: jobId }),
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
      setIsLoading(false);
    }
  };

  return (
    <Button 
      variant="outline" 
      onClick={handleBookmark}
      disabled={isLoading}
      className="flex-1 rounded-xl gap-2 h-11"
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : (
        <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current text-primary' : ''}`} />
      )}
      {isLoading ? 'Memproses...' : (isBookmarked ? 'Tersimpan' : 'Simpan')}
    </Button>
  );
}