// import { SupabaseClient } from '@supabase/supabase-js';
// import { supabase as defaultSupabase } from '@/lib/supabaseClient';

// export interface Perusahaan {
//   id: string;
//   nama: string;
//   deskripsi: string;
//   alamat: string;
//   website?: string;
//   email?: string;
//   telepon?: string;
//   created_at: string;
//   _count?: {
//     lowongan: number;
//   };
// }

// export class PerusahaanRepository {
//   private supabase: SupabaseClient;

//   constructor(supabase?: SupabaseClient) {
//     this.supabase = supabase || defaultSupabase;
//   }

//   async findAll() {
//     // Kita ambil data perusahaan beserta hitungan lowongan aktif
//     const { data, error } = await this.supabase
//       .from('perusahaan')
//       .select(`
//         *,
//         lowongan(count)
//       `)
//       .order('nama');

//     if (error) throw error;

//     return data.map(p => ({
//       ...p,
//       lowongan_count: p.lowongan?.[0]?.count || 0
//     }));
//   }

//   async getById(id: string) {
//     const { data, error } = await this.supabase
//       .from('perusahaan')
//       .select('*, lowongan(*)')
//       .eq('id', id)
//       .single();

//     if (error) throw error;
//     return data;
//   }
// }
