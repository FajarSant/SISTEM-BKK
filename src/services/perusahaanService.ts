// src/services/perusahaanService.ts
import { Perusahaan, PerusahaanFormData, ApiResponse } from "@/types/perusahaan";

interface FetchPerusahaanParams {
  page?: number;
  limit?: number;
  search?: string;
}

export const perusahaanService = {
  async fetchAll(params: FetchPerusahaanParams = {}): Promise<ApiResponse<Perusahaan[]>> {
    const { page = 1, limit = 10, search } = params;
    const urlParams = new URLSearchParams();
    
    urlParams.append('page', page.toString());
    urlParams.append('limit', limit.toString());
    
    if (search && search.trim() !== "") {
      urlParams.append('search', search);
    }
    
    const url = `/api/perusahaan?${urlParams.toString()}`;
    const response = await fetch(url);
    return response.json();
  },

  async getById(id: string): Promise<ApiResponse<Perusahaan>> {
    const response = await fetch(`/api/perusahaan/${id}`);
    return response.json();
  },

  async create(data: Partial<PerusahaanFormData>): Promise<ApiResponse<Perusahaan>> {
    const submitData: any = {
      nama: data.nama || "",
      alamat: data.alamat || "",
      email: data.email || "",
    };
    
    if (data.logo && data.logo.trim() !== "") submitData.logo = data.logo;
    if (data.telepon && data.telepon.trim() !== "") submitData.telepon = data.telepon;
    if (data.website && data.website.trim() !== "") submitData.website = data.website;
    if (data.deskripsi && data.deskripsi.trim() !== "") submitData.deskripsi = data.deskripsi;

    const response = await fetch("/api/perusahaan", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(submitData),
    });
    return response.json();
  },

  async update(id: string, data: Partial<PerusahaanFormData>): Promise<ApiResponse<Perusahaan>> {
    const submitData: any = {};
    
    if (data.nama !== undefined) submitData.nama = data.nama;
    if (data.logo !== undefined) submitData.logo = data.logo || null;
    if (data.alamat !== undefined) submitData.alamat = data.alamat || null;
    if (data.email !== undefined) submitData.email = data.email || null;
    if (data.telepon !== undefined) submitData.telepon = data.telepon || null;
    if (data.website !== undefined) submitData.website = data.website || null;
    if (data.deskripsi !== undefined) submitData.deskripsi = data.deskripsi || null;

    const response = await fetch(`/api/perusahaan/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(submitData),
    });
    return response.json();
  },

  async delete(id: string): Promise<ApiResponse<null>> {
    const response = await fetch(`/api/perusahaan/${id}`, {
      method: "DELETE",
    });
    return response.json();
  },

  async fetchAllStats(): Promise<ApiResponse<Perusahaan[]>> {
    const response = await fetch(`/api/perusahaan?limit=9999`);
    return response.json();
  },
};