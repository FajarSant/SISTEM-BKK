// import { SupabaseClient } from '@supabase/supabase-js';
// import { Bookmark } from './bookmark.types';

// export class BookmarkRepository {
//   constructor(private supabase: SupabaseClient) {}

//   async findByPenggunaId(penggunaId: string): Promise<Bookmark[]> {
//     const { data, error } = await this.supabase
//       .from('bookmark')
//       .select('*, lowongan(*, perusahaan(*))')
//       .eq('pengguna_id', penggunaId);

//     if (error) throw error;
//     return data || [];
//   }

//   async checkDuplicate(penggunaId: string, lowonganId: string): Promise<boolean> {
//     const { count, error } = await this.supabase
//       .from('bookmark')
//       .select('*', { count: 'exact', head: true })
//       .eq('pengguna_id', penggunaId)
//       .eq('lowongan_id', lowonganId);

//     if (error) throw error;
//     return (count || 0) > 0;
//   }

//   async add(penggunaId: string, lowonganId: string): Promise<Bookmark> {
//     const { data, error } = await this.supabase
//       .from('bookmark')
//       .insert({ pengguna_id: penggunaId, lowongan_id: lowonganId })
//       .select()
//       .single();

//     if (error) throw error;
//     return data;
//   }

//   async remove(penggunaId: string, lowonganId: string): Promise<void> {
//     const { error } = await this.supabase
//       .from('bookmark')
//       .delete()
//       .eq('pengguna_id', penggunaId)
//       .eq('lowongan_id', lowonganId);

//     if (error) throw error;
//   }
// }
