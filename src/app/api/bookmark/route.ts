// import { NextRequest, NextResponse } from 'next/server';
// import { createClient } from '@/lib/supabaseServer';
// import { BookmarkRepository } from '@/modules/bookmark/bookmark.repository';
// import { BookmarkService } from '@/modules/bookmark/bookmark.service';
// import { PenggunaRepository } from '@/modules/pengguna/pengguna.repository';
// import { toggleBookmarkSchema } from '@/utils/validator';
// import { handleError, AppError } from '@/utils/error-handler';

// export async function POST(req: NextRequest) {
//   try {
//     const supabase = await createClient();
//     const { data: { user }, error: authError } = await supabase.auth.getUser();

//     if (authError || !user) {
//       throw new AppError('Unauthorized', 401);
//     }

//     const body = await req.json();
//     const { lowongan_id } = toggleBookmarkSchema.parse(body);

//     const penggunaRepo = new PenggunaRepository(supabase);
//     const profile = await penggunaRepo.findByAuthId(user.id);

//     if (!profile) {
//       throw new AppError('Profil tidak ditemukan', 404);
//     }

//     const repo = new BookmarkRepository(supabase);
//     const service = new BookmarkService(repo);

//     const result = await service.toggleBookmark(profile.id, lowongan_id);

//     return NextResponse.json({
//       success: true,
//       message: result.action === 'added' ? 'Berhasil menambah bookmark' : 'Berhasil menghapus bookmark',
//       data: result.data,
//     });
//   } catch (error) {
//     return handleError(error);
//   }
// }

// export async function GET() {
//   try {
//     const supabase = await createClient();
//     const { data: { user }, error: authError } = await supabase.auth.getUser();

//     if (authError || !user) {
//       throw new AppError('Unauthorized', 401);
//     }

//     const penggunaRepo = new PenggunaRepository(supabase);
//     const profile = await penggunaRepo.findByAuthId(user.id);

//     if (!profile) {
//       throw new AppError('Profil tidak ditemukan', 404);
//     }

//     const repo = new BookmarkRepository(supabase);
//     const service = new BookmarkService(repo);

//     const data = await service.getMyBookmarks(profile.id);

//     return NextResponse.json({
//       success: true,
//       message: 'Berhasil mengambil data bookmark',
//       data,
//     });
//   } catch (error) {
//     return handleError(error);
//   }
// }
