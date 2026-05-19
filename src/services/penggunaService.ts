import { Pengguna, PenggunaFormData, ApiResponse } from "@/types/index";

interface FetchPenggunaParams {
  page?: number;
  limit?: number;
  search?: string;
  peran?: string;
  status?: string;
  angkatan?: string;
}

export const penggunaService = {
  async fetchAll(params: FetchPenggunaParams = {}): Promise<ApiResponse<Pengguna[]>> {
    const { page = 1, limit = 10, search, peran, status, angkatan } = params;
    let url = `/api/pengguna?page=${page}&limit=${limit}`;
    if (search) url += `&search=${encodeURIComponent(search)}`;
    if (peran) url += `&peran=${peran}`;
    if (status) url += `&status=${status}`;
    if (angkatan) url += `&angkatan=${angkatan}`;

    const response = await fetch(url);
    return response.json();
  },

  async create(data: Partial<PenggunaFormData>): Promise<ApiResponse<Pengguna>> {
    const response = await fetch("/api/pengguna", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  async update(id: string, data: Partial<PenggunaFormData>): Promise<ApiResponse<Pengguna>> {
    const response = await fetch(`/api/pengguna?id=${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  async delete(id: string): Promise<ApiResponse<null>> {
    const response = await fetch(`/api/pengguna?id=${id}`, {
      method: "DELETE",
    });
    return response.json();
  },
};