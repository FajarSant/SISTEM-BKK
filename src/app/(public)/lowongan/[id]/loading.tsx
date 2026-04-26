// src/app/lowongan/[id]/loading.tsx
import Navbar from "@/components/Navbar";
import { Footer } from "@/components/home/Footer";

export default function LowonganDetailLoading() {
  return (
    <div className="min-h-screen bg-linear-to-b from-slate-50 via-white to-slate-50">
      <Navbar />
      
      <main className="container mx-auto px-6 py-8 max-w-6xl">
        <div className="h-6 w-32 bg-slate-200 rounded animate-pulse mb-6" />
        
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl border p-6 md:p-8 space-y-4">
              <div className="h-6 w-24 bg-slate-200 rounded-full animate-pulse" />
              <div className="h-8 w-3/4 bg-slate-200 rounded animate-pulse" />
              <div className="flex gap-4">
                <div className="h-4 w-32 bg-slate-200 rounded animate-pulse" />
                <div className="h-4 w-24 bg-slate-200 rounded animate-pulse" />
              </div>
            </div>
            
            <div className="bg-white rounded-2xl border p-6 md:p-8 space-y-4">
              <div className="h-6 w-48 bg-slate-200 rounded animate-pulse" />
              <div className="space-y-2">
                <div className="h-4 w-full bg-slate-200 rounded animate-pulse" />
                <div className="h-4 w-11/12 bg-slate-200 rounded animate-pulse" />
                <div className="h-4 w-10/12 bg-slate-200 rounded animate-pulse" />
              </div>
            </div>
          </div>
          
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border p-6 space-y-4">
              <div className="h-10 w-full bg-slate-200 rounded-xl animate-pulse" />
              <div className="flex gap-3">
                <div className="h-10 w-1/2 bg-slate-200 rounded-xl animate-pulse" />
                <div className="h-10 w-1/2 bg-slate-200 rounded-xl animate-pulse" />
              </div>
            </div>
            
            <div className="bg-white rounded-2xl border p-6 space-y-4">
              <div className="h-6 w-32 bg-slate-200 rounded animate-pulse" />
              <div className="space-y-3">
                <div className="flex justify-between">
                  <div className="h-4 w-24 bg-slate-200 rounded animate-pulse" />
                  <div className="h-4 w-20 bg-slate-200 rounded animate-pulse" />
                </div>
                <div className="flex justify-between">
                  <div className="h-4 w-24 bg-slate-200 rounded animate-pulse" />
                  <div className="h-4 w-20 bg-slate-200 rounded animate-pulse" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}