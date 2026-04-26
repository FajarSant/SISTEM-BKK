// import { PenggunaRepository } from './pengguna.repository';
// import { Pengguna, CreatePenggunaDTO } from './pengguna.types';
// import { AppError } from '@/utils/error-handler';

// export class PenggunaService {
//   constructor(private repo: PenggunaRepository) {}

//   async getProfile(authId: string): Promise<Pengguna> {
//     const profile = await this.repo.findByAuthId(authId);
//     if (!profile) {
//       throw new AppError('Profil tidak ditemukan', 404);
//     }
//     return profile;
//   }

//   async syncProfile(dto: CreatePenggunaDTO): Promise<Pengguna> {
//     const existing = await this.repo.findByAuthId(dto.auth_id);
//     if (existing) {
//       return existing;
//     }
//     return this.repo.create(dto);
//   }
// }
