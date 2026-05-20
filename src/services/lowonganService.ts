// src/services/lowonganService.ts
import { Lowongan, LowonganFormData, ApiResponse } from "@/types/lowongan";

interface FetchLowonganParams {
  page?: number;
  limit?: number;
  search?: string;
  tipe?: string;
  status?: string;
}

interface PerusahaanOption {
  id: string;
  nama: string;
}

export const lowonganService = {
  async fetchAll(params: FetchLowonganParams = {}): Promise<ApiResponse<Lowongan[]>> {
    const { page = 1, limit = 10, search, tipe, status } = params;
    const urlParams = new URLSearchParams();
    
    urlParams.append('page', page.toString());
    urlParams.append('limit', limit.toString());
    
    if (search && search.trim() !== "") urlParams.append('search', search);
    if (tipe && tipe !== "") urlParams.append('tipe', tipe);
    if (status && status !== "") urlParams.append('status', status);
    
    const url = `/api/lowongan?${urlParams.toString()}`;
    const response = await fetch(url);
    return response.json();
  },

  async fetchAllStats(): Promise<ApiResponse<Lowongan[]>> {
    const response = await fetch(`/api/lowongan?limit=9999`);
    return response.json();
  },

  async getById(id: string): Promise<ApiResponse<Lowongan>> {
    const response = await fetch(`/api/lowongan?id=${id}`);
    return response.json();
  },

  // Get all perusahaan for dropdown
  async getPerusahaanList(): Promise<ApiResponse<PerusahaanOption[]>> {
    const response = await fetch(`/api/perusahaan?limit=100`);
    return response.json();
  },

  async create(data: Partial<LowonganFormData>): Promise<ApiResponse<Lowongan>> {
    // Validasi perusahaan_id harus ada
    if (!data.perusahaan_id) {
      return {
        success: false,
        error: "Perusahaan harus dipilih terlebih dahulu",
      };
    }

    const submitData: any = {
      perusahaan_id: data.perusahaan_id,
      judul: data.judul || "",
      deskripsi: data.deskripsi || "",
      tipe_pekerjaan: data.tipe_pekerjaan || "FULLTIME",
      is_active: data.is_active !== undefined ? data.is_active : true,
    };
    
    if (data.persyaratan && data.persyaratan.trim() !== "") {
      submitData.persyaratan = data.persyaratan;
    }
    
    if (data.lokasi && data.lokasi.trim() !== "") {
      submitData.lokasi = data.lokasi;
    }
    
    if (data.gaji_minimal && data.gaji_minimal !== "") {
      submitData.gaji_minimal = parseInt(data.gaji_minimal);
    }
    
    if (data.gaji_maksimal && data.gaji_maksimal !== "") {
      submitData.gaji_maksimal = parseInt(data.gaji_maksimal);
    }
    
    if (data.tanggal_berakhir && data.tanggal_berakhir !== "") {
      submitData.tanggal_berakhir = data.tanggal_berakhir;
    }

    const response = await fetch("/api/lowongan", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(submitData),
    });
    return response.json();
  },

  async update(id: string, data: Partial<LowonganFormData>): Promise<ApiResponse<Lowongan>> {
    const submitData: any = {};
    
    if (data.judul !== undefined && data.judul !== "") submitData.judul = data.judul;
    if (data.deskripsi !== undefined && data.deskripsi !== "") submitData.deskripsi = data.deskripsi;
    if (data.tipe_pekerjaan !== undefined) submitData.tipe_pekerjaan = data.tipe_pekerjaan;
    if (data.is_active !== undefined) submitData.is_active = data.is_active;
    if (data.persyaratan !== undefined) submitData.persyaratan = data.persyaratan || null;
    if (data.lokasi !== undefined) submitData.lokasi = data.lokasi || null;
    if (data.gaji_minimal !== undefined) {
      submitData.gaji_minimal = data.gaji_minimal ? parseInt(data.gaji_minimal) : null;
    }
    if (data.gaji_maksimal !== undefined) {
      submitData.gaji_maksimal = data.gaji_maksimal ? parseInt(data.gaji_maksimal) : null;
    }
    if (data.tanggal_berakhir !== undefined) {
      submitData.tanggal_berakhir = data.tanggal_berakhir || null;
    }

    const response = await fetch(`/api/lowongan?id=${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(submitData),
    });
    return response.json();
  },

  async delete(id: string): Promise<ApiResponse<null>> {
    const response = await fetch(`/api/lowongan?id=${id}`, {
      method: "DELETE",
    });
    return response.json();
  },
};