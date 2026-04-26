// src/components/lowongan/BookmarkButton.tsx
'use client';

import { useState, useEffect } from "react";
import { Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import Swal from "sweetalert2";

interface BookmarkButtonProps {
  jobId: number;
}

export function BookmarkButton({ jobId }: BookmarkButtonProps) {
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("auth-storage");
      if (stored) {
        const parsed = JSON.parse(stored);
        setUser(parsed.state?.user);
      }
    } catch (error) {
      console.error("Failed to get user:", error);
    }
  }, []);

  const handleBookmark = async () => {
    if (!user) {
      const result = await Swal.fire({
        title: "Perlu Login",
        text: "Login untuk menyimpan lowongan ini",
        icon: "info",
        showCancelButton: true,
        confirmButtonText: "Login",
      });
      if (result.isConfirmed) {
        window.location.href = "/login";
      }
      return;
    }

    setIsBookmarked(!isBookmarked);
    await Swal.fire({
      title: isBookmarked ? "Dihapus" : "Tersimpan",
      text: isBookmarked
        ? "Lowongan dihapus dari tersimpan"
        : "Lowongan disimpan",
      icon: "success",
      timer: 1500,
      showConfirmButton: false,
    });
  };

  return (
    <Button
      variant="outline"
      onClick={handleBookmark}
      className="flex-1 rounded-xl gap-2"
    >
      <Bookmark
        className={`w-4 h-4 ${isBookmarked ? "fill-primary text-primary" : ""}`}
      />
      {isBookmarked ? "Tersimpan" : "Simpan"}
    </Button>
  );
}