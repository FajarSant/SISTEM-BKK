// src/components/lowongan/BookmarkButton.tsx
'use client';

import { useState, useEffect } from 'react';
import { Bookmark, Loader2 } from 'lucide-react';
import { Button } from "@/components/ui/button";
import Swal from 'sweetalert2';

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
        const res = await fetch(`/api/bookmarks/check?lowongan_id=${jobId}`, {
          credentials: 'include',
        });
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
      
      // Tampilkan loading
      Swal.fire({
        title: 'Memproses...',
        text: 'Sedang menyimpan bookmark',
        allowOutsideClick: false,
        allowEscapeKey: false,
        showConfirmButton: false,
        didOpen: () => {
          Swal.showLoading();
        },
      });
      
      const res = await fetch('/api/bookmarks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ lowongan_id: jobId }),
      });
      
      const json = await res.json();
      
      // Tutup loading
      Swal.close();
      
      if (res.status === 401) {
        Swal.fire({
          icon: 'error',
          title: 'Silakan Login',
          text: 'Anda perlu login untuk menyimpan lowongan',
          confirmButtonColor: '#3085d6',
          confirmButtonText: 'Login',
        }).then((result) => {
          if (result.isConfirmed) {
            window.location.href = '/login';
          }
        });
        return;
      }

      if (json.success) {
        setIsBookmarked(json.action === 'added');
        
        Swal.fire({
          icon: 'success',
          title: json.action === 'added' ? 'Tersimpan!' : 'Dihapus!',
          text: json.action === 'added' 
            ? 'Lowongan telah disimpan ke bookmark' 
            : 'Lowongan telah dihapus dari bookmark',
          timer: 1500,
          showConfirmButton: false,
        });
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Gagal',
          text: json.message || 'Terjadi kesalahan, silakan coba lagi',
          confirmButtonColor: '#3085d6',
        });
      }
    } catch (error) {
      Swal.close();
      console.error("Bookmark error:", error);
      Swal.fire({
        icon: 'error',
        title: 'Gagal',
        text: 'Terjadi kesalahan, silakan coba lagi',
        confirmButtonColor: '#3085d6',
      });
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