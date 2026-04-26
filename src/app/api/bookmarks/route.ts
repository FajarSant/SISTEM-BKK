// import { NextResponse } from 'next/server';
// import { supabase } from '@/lib/supabaseClient';

// export async function POST(request: Request) {
//   try {
//     const { lowongan_id } = await request.json();
    
//     // Ambil user dari session
//     const { data: { user } } = await supabase.auth.getUser();
    
//     if (!user) {
//       return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
//     }

//     // Cek apakah sudah ada
//     const { data: existing } = await supabase
//       .from('bookmarks')
//       .select('id')
//       .eq('lowongan_id', lowongan_id)
//       .eq('pengguna_id', user.id)
//       .single();

//     if (existing) {
//       // Jika sudah ada, hapus (Toggle Bookmark)
//       await supabase.from('bookmarks').delete().eq('id', existing.id);
//       return NextResponse.json({ success: true, action: 'removed' });
//     }

//     // Jika belum ada, simpan
//     const { error } = await supabase
//       .from('bookmarks')
//       .insert({
//         lowongan_id: lowongan_id,
//         pengguna_id: user.id
//       });

//     if (error) throw error;

//     return NextResponse.json({ success: true, action: 'added' });
//   } catch (error) {
//     const errorMessage = error instanceof Error ? error.message : "Internal Server Error";
//     return NextResponse.json({ success: false, message: errorMessage }, { status: 500 });
//   }
// }
