// import { LowonganRepository } from './lowongan.repository';
// import { Lowongan, LowonganFilter, CreateLowonganDTO, UpdateLowonganDTO } from './lowongan.types';
// import { AppError } from '@/utils/error-handler';

// export class LowonganService {
//   constructor(private repo: LowonganRepository) {}

//   async getFilteredLowongan(filter: LowonganFilter): Promise<Lowongan[]> {
//     return this.repo.findAll(filter);
//   }

//   async getLowonganById(id: string): Promise<Lowongan> {
//     const lowongan = await this.repo.findById(id);
//     if (!lowongan) {
//       throw new AppError('Lowongan tidak ditemukan', 404);
//     }
//     return lowongan;
//   }

//   async createLowongan(dto: CreateLowonganDTO): Promise<Lowongan> {
//     // Business logic: check if company exists, etc.
//     return this.repo.create(dto);
//   }

//   async updateLowongan(id: string, dto: UpdateLowonganDTO): Promise<Lowongan> {
//     const existing = await this.repo.findById(id);
//     if (!existing) {
//       throw new AppError('Lowongan tidak ditemukan', 404);
//     }
//     return this.repo.update(id, dto);
//   }
// }
