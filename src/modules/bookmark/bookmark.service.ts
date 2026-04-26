// import { BookmarkRepository } from './bookmark.repository';
// import { Bookmark } from './bookmark.types';
// import { AppError } from '@/utils/error-handler';

// export class BookmarkService {
//   constructor(private repo: BookmarkRepository) {}

//   async toggleBookmark(penggunaId: string, lowonganId: string): Promise<{ action: 'added' | 'removed'; data?: Bookmark }> {
//     const isDuplicate = await this.repo.checkDuplicate(penggunaId, lowonganId);

//     if (isDuplicate) {
//       await this.repo.remove(penggunaId, lowonganId);
//       return { action: 'removed' };
//     }

//     const bookmark = await this.repo.add(penggunaId, lowonganId);
//     return { action: 'added', data: bookmark };
//   }

//   async getMyBookmarks(penggunaId: string): Promise<Bookmark[]> {
//     return this.repo.findByPenggunaId(penggunaId);
//   }
// }
