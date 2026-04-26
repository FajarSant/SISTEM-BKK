// import { SupabaseClient } from '@supabase/supabase-js';
// import { supabase as defaultSupabase } from '@/lib/supabase/client';
// import { Lowongan, CreateLowonganDTO, UpdateLowonganDTO, LowonganFilter, LowonganWithPerusahaan } from './lowongan.types';

// export class LowonganRepository {
//   private supabase: SupabaseClient;

//   constructor(supabase?: SupabaseClient) {
//     this.supabase = supabase || defaultSupabase;
//   }

//   async findAll(filter?: LowonganFilter): Promise<LowonganWithPerusahaan[]> {
//     let query = this.supabase.from('lowongan').select('*, perusahaan(*)');

//     if (filter?.jenis) {
//       query = query.eq('jenis', filter.jenis);
//     }

//     if (filter?.is_active !== undefined) {
//       query = query.eq('is_active', filter.is_active);
//     }

//     if (filter?.exclude_expired) {
//       query = query.gt('tanggal_berakhir', new Date().toISOString());
//     }

//     const { data, error } = await query.order('created_at', { ascending: false });

//     if (error) throw error;
//     return data || [];
//   }

//   async getById(id: string): Promise<LowonganWithPerusahaan | null> {
//     // Validasi format UUID sederhana untuk mencegah error 22P02
//     const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
//     if (!uuidRegex.test(id)) {
//       return null;
//     }

//     const { data, error } = await this.supabase
//       .from('lowongan')
//       .select('*, perusahaan(*)')
//       .eq('id', id)
//       .single();

//     if (error) {
//       if (error.code === 'PGRST116' || error.code === '22P02') return null;
//       throw error;
//     }
//     return data;
//   }

//   async create(dto: CreateLowonganDTO): Promise<Lowongan> {
//     const { data, error } = await this.supabase
//       .from('lowongan')
//       .insert(dto)
//       .select()
//       .single();

//     if (error) throw error;
//     return data;
//   }

//   async update(id: string, dto: UpdateLowonganDTO): Promise<Lowongan> {
//     const { data, error } = await this.supabase
//       .from('lowongan')
//       .update(dto)
//       .eq('id', id)
//       .select()
//       .single();

//     if (error) throw error;
//     return data;
//   }

//   async delete(id: string): Promise<void> {
//     const { error } = await this.supabase.from('lowongan').delete().eq('id', id);
//     if (error) throw error;
//   }
// }
