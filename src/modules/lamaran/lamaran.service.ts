// import { LamaranRepository } from './lamaran.repository';
// import { LowonganRepository } from '../lowongan/lowongan.repository';
// import { Lamaran, CreateLamaranDTO } from './lamaran.types';
// import { AppError } from '@/utils/error-handler';

// export class LamaranService {
//   constructor(
//     private repo: LamaranRepository,
//     private lowonganRepo: LowonganRepository
//   ) {}

//   async applyLowongan(penggunaId: string, dto: CreateLamaranDTO): Promise<Lamaran> {
//     // 1. Check if lowongan exists and is still active
//     const lowongan = await this.lowonganRepo.findById(dto.lowongan_id);
//     if (!lowongan) {
//       throw new AppError('Lowongan tidak ditemukan', 404);
//     }

//     if (!lowongan.is_active || new Date(lowongan.tanggal_berakhir) < new Date()) {
//       throw new AppError('Lowongan sudah berakhir atau tidak aktif', 400);
//     }

//     // 2. Check for duplicate application
//     const isDuplicate = await this.repo.checkDuplicate(penggunaId, dto.lowongan_id);
//     if (isDuplicate) {
//       throw new AppError('Anda sudah melamar pada lowongan ini', 400);
//     }

//     // 3. Create lamaran
//     return this.repo.create(penggunaId, dto);
//   }

//   async getMyLamaran(penggunaId: string): Promise<Lamaran[]> {
//     return this.repo.findByPenggunaId(penggunaId);
//   }

//   async getLamaranByLowongan(lowonganId: string): Promise<Lamaran[]> {
//     return this.repo.findByLowonganId(lowonganId);
//   }
// }
