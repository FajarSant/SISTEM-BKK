// src/components/lowongan/ShareButton.tsx
'use client';

import { Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Swal from "sweetalert2";

export function ShareButton() {
  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: document.title,
          url: window.location.href,
        });
      } catch (error) {
        console.log("Error sharing:", error);
      }
    } else {
      await navigator.clipboard.writeText(window.location.href);
      Swal.fire({
        title: "Link Disalin!",
        text: "Link lowongan telah disalin ke clipboard",
        icon: "success",
        timer: 1500,
        showConfirmButton: false,
      });
    }
  };

  return (
    <Button variant="outline" onClick={handleShare} className="flex-1 rounded-xl gap-2">
      <Share2 className="w-4 h-4" />
      Bagikan
    </Button>
  );
}