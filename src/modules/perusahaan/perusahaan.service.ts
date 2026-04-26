// import { PerusahaanRepository } from './perusahaan.repository';
// import { Perusahaan, CreatePerusahaanDTO } from './perusahaan.types';
// import { AppError } from '@/utils/error-handler';

// export class PerusahaanService {
//   constructor(private repo: PerusahaanRepository) {}

//   async getAllPerusahaan(): Promise<Perusahaan[]> {
//     return this.repo.findAll();
//   }

//   async getPerusahaanById(id: string): Promise<Perusahaan> {
//     const perusahaan = await this.repo.findById(id);
//     if (!perusahaan) {
//       throw new AppError('Perusahaan tidak ditemukan', 404);
//     }
//     return perusahaan;
//   }

//   async createPerusahaan(dto: CreatePerusahaanDTO): Promise<Perusahaan> {
//     return this.repo.create(dto);
//   }
// }
