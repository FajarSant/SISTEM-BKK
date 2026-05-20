// src/services/penggunaService.ts
import { Pengguna, PenggunaFormData, ApiResponse } from "@/types/index";

interface FetchPenggunaParams {
  page?: number;
  limit?: number;
  search?: string;
  peran?: string;
  status?: string;
  angkatan?: string;
}

// Interface untuk data yang dikirim ke API
interface PenggunaCreateData {
  nisn: string;
  nama: string;
  email: string;
  kata_sandi?: string;
  peran?: string;
  telepon?: string | null;
  alamat?: string | null;
  bio?: string | null;
  tanggal_lahir?: string | null;
  jenis_kelamin?: string | null;
  angkatan?: number | null;
  jurusan?: string | null;
  status_saat_ini?: string;
  is_active?: boolean;
}

export const penggunaService = {
 // src/services/penggunaService.ts
async fetchAll(params: FetchPenggunaParams = {}): Promise<ApiResponse<Pengguna[]>> {
  const { page = 1, limit = 10, search, peran, status, angkatan } = params;
  const urlParams = new URLSearchParams();
  
  urlParams.append('page', page.toString());
  urlParams.append('limit', limit.toString());
  
  if (search && search.trim() !== "") {
    urlParams.append('search', search);
  }
  if (peran && peran !== "") {
    urlParams.append('peran', peran);
  }
  if (status && status !== "") {
    urlParams.append('status', status); // Parameter status
  }
  if (angkatan && angkatan !== "") {
    urlParams.append('angkatan', angkatan);
  }
  
  const url = `/api/pengguna?${urlParams.toString()}`;
  console.log("Fetch URL:", url); // Untuk debugging
  
  const response = await fetch(url);
  return response.json();
},
  async create(data: Partial<PenggunaFormData>): Promise<ApiResponse<Pengguna>> {
    const submitData: PenggunaCreateData = {
      nisn: data.nisn || "",
      nama: data.nama || "",
      email: data.email || "",
    };
    
    // Add optional fields only if they have values
    if (data.kata_sandi) submitData.kata_sandi = data.kata_sandi;
    if (data.peran) submitData.peran = data.peran;
    if (data.telepon) submitData.telepon = data.telepon;
    if (data.alamat) submitData.alamat = data.alamat;
    if (data.bio) submitData.bio = data.bio;
    if (data.tanggal_lahir) submitData.tanggal_lahir = data.tanggal_lahir;
    if (data.jenis_kelamin) submitData.jenis_kelamin = data.jenis_kelamin;
    if (data.angkatan) submitData.angkatan = parseInt(data.angkatan);
    if (data.jurusan) submitData.jurusan = data.jurusan;
    if (data.status_saat_ini) submitData.status_saat_ini = data.status_saat_ini;
    if (data.is_active !== undefined) submitData.is_active = data.is_active;
    
    const response = await fetch("/api/pengguna", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(submitData),
    });
    return response.json();
  },

  async update(id: string, data: Partial<PenggunaFormData>): Promise<ApiResponse<Pengguna>> {
    const submitData: PenggunaCreateData = {
      nisn: "",
      nama: "",
      email: ""
    };
    
    // Add fields only if they have values
    if (data.nisn) submitData.nisn = data.nisn;
    if (data.nama) submitData.nama = data.nama;
    if (data.email) submitData.email = data.email;
    if (data.kata_sandi && data.kata_sandi !== "") submitData.kata_sandi = data.kata_sandi;
    if (data.peran) submitData.peran = data.peran;
    if (data.telepon !== undefined) submitData.telepon = data.telepon || null;
    if (data.alamat !== undefined) submitData.alamat = data.alamat || null;
    if (data.bio !== undefined) submitData.bio = data.bio || null;
    if (data.tanggal_lahir !== undefined) submitData.tanggal_lahir = data.tanggal_lahir || null;
    if (data.jenis_kelamin !== undefined) submitData.jenis_kelamin = data.jenis_kelamin || null;
    if (data.angkatan !== undefined) {
      submitData.angkatan = data.angkatan ? parseInt(data.angkatan) : null;
    }
    if (data.jurusan !== undefined) submitData.jurusan = data.jurusan || null;
    if (data.status_saat_ini) submitData.status_saat_ini = data.status_saat_ini;
    if (data.is_active !== undefined) submitData.is_active = data.is_active;

    const response = await fetch(`/api/pengguna?id=${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(submitData),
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