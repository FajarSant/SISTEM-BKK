// import { SupabaseClient } from '@supabase/supabase-js';
// import { Lamaran, CreateLamaranDTO, UpdateLamaranStatusDTO } from './lamaran.types';

// export class LamaranRepository {
//   constructor(private supabase: SupabaseClient) {}

//   async findByPenggunaId(penggunaId: string): Promise<Lamaran[]> {
//     const { data, error } = await this.supabase
//       .from('lamaran')
//       .select('*, lowongan(*, perusahaan(*))')
//       .eq('pengguna_id', penggunaId)
//       .order('created_at', { ascending: false });

//     if (error) throw error;
//     return data || [];
//   }

//   async findByLowonganId(lowonganId: string): Promise<Lamaran[]> {
//     const { data, error } = await this.supabase
//       .from('lamaran')
//       .select('*, pengguna(*)')
//       .eq('lowongan_id', lowonganId)
//       .order('created_at', { ascending: false });

//     if (error) throw error;
//     return data || [];
//   }

//   async checkDuplicate(penggunaId: string, lowonganId: string): Promise<boolean> {
//     const { count, error } = await this.supabase
//       .from('lamaran')
//       .select('*', { count: 'exact', head: true })
//       .eq('pengguna_id', penggunaId)
//       .eq('lowongan_id', lowonganId);

//     if (error) throw error;
//     return (count || 0) > 0;
//   }

//   async create(penggunaId: string, dto: CreateLamaranDTO): Promise<Lamaran> {
//     const { data, error } = await this.supabase
//       .from('lamaran')
//       .insert({
//         pengguna_id: penggunaId,
//         lowongan_id: dto.lowongan_id,
//         resume_url: dto.resume_url,
//         catatan: dto.catatan,
//       })
//       .select()
//       .single();

//     if (error) throw error;
//     return data;
//   }

//   async updateStatus(id: string, dto: UpdateLamaranStatusDTO): Promise<Lamaran> {
//     const { data, error } = await this.supabase
//       .from('lamaran')
//       .update({ status: dto.status })
//       .eq('id', id)
//       .select()
//       .single();

//     if (error) throw error;
//     return data;
//   }
// }
