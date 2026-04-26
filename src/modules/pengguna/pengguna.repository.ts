// import { SupabaseClient } from '@supabase/supabase-js';
// import { Pengguna, CreatePenggunaDTO, UpdatePenggunaDTO } from './pengguna.types';

// export class PenggunaRepository {
//   constructor(private supabase: SupabaseClient) {}

//   async findByAuthId(authId: string): Promise<Pengguna | null> {
//     const { data, error } = await this.supabase
//       .from('pengguna')
//       .select('*')
//       .eq('auth_id', authId)
//       .single();

//     if (error) {
//       if (error.code === 'PGRST116') return null;
//       throw error;
//     }
//     return data;
//   }

//   async create(dto: CreatePenggunaDTO): Promise<Pengguna> {
//     const { data, error } = await this.supabase
//       .from('pengguna')
//       .insert(dto)
//       .select()
//       .single();

//     if (error) throw error;
//     return data;
//   }

//   async update(id: string, dto: UpdatePenggunaDTO): Promise<Pengguna> {
//     const { data, error } = await this.supabase
//       .from('pengguna')
//       .update(dto)
//       .eq('id', id)
//       .select()
//       .single();

//     if (error) throw error;
//     return data;
//   }
// }
