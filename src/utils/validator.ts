import { z } from 'zod';

export const createLamaranSchema = z.object({
  lowongan_id: z.string().uuid(),
  resume_url: z.string().url().optional(),
  catatan: z.string().max(500).optional(),
});

export const lowonganFilterSchema = z.object({
  jenis: z.enum(['FULLTIME', 'PARTTIME', 'INTERNSHIP', 'CONTRACT']).optional(),
  is_active: z.preprocess((val) => val === 'true', z.boolean()).optional(),
  exclude_expired: z.preprocess((val) => val === 'true', z.boolean()).optional(),
});

export const toggleBookmarkSchema = z.object({
  lowongan_id: z.string().uuid(),
});
