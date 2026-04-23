/**
 * Reusable Loading Skeleton Components
 * Untuk menampilkan skeleton loader yang menarik saat data sedang dimuat
 */

import { motion } from 'framer-motion';
import { Skeleton } from '@/components/ui/skeleton';
import {
  shimmerAnimation,
  fadeInUpAnimation,
  scaleInAnimation,
  viewportSettings,
} from '@/lib/motion-presets';

// Komponen Skeleton untuk Job Card
export function JobCardSkeleton({ delay = 0 }: { delay?: number }) {
  return (
    <motion.div
      {...fadeInUpAnimation}
      transition={{
        ...fadeInUpAnimation.transition,
        delay: delay * 0.12,
      }}
      whileInView="animate"
      initial="initial"
      viewport={viewportSettings}
      className="rounded-2xl border border-slate-100 shadow-sm overflow-hidden bg-white p-6 space-y-4"
    >
      {/* Header */}
      <div className="flex justify-between items-start">
        <motion.div
          animate={shimmerAnimation}
          className="w-12 h-12 bg-slate-200 rounded-xl"
        />
        <Skeleton className="h-6 w-20 rounded-full" />
      </div>

      {/* Title */}
      <motion.div animate={shimmerAnimation}>
        <Skeleton className="h-6 w-3/4" />
      </motion.div>

      {/* Company */}
      <motion.div animate={shimmerAnimation}>
        <Skeleton className="h-4 w-2/3" />
      </motion.div>

      {/* Location */}
      <motion.div animate={shimmerAnimation}>
        <Skeleton className="h-4 w-40" />
      </motion.div>

      {/* Button */}
      <motion.div animate={shimmerAnimation}>
        <Skeleton className="h-10 w-full rounded-xl" />
      </motion.div>
    </motion.div>
  );
}

// Komponen Skeleton untuk Perusahaan Card
export function CompanyCardSkeleton({ delay = 0 }: { delay?: number }) {
  return (
    <motion.div
      {...scaleInAnimation}
      transition={{
        ...scaleInAnimation.transition,
        delay: delay * 0.12,
      }}
      whileInView="animate"
      initial="initial"
      viewport={viewportSettings}
      className="rounded-2xl border border-slate-100 shadow-sm overflow-hidden bg-white p-6 space-y-4"
    >
      {/* Logo */}
      <motion.div animate={shimmerAnimation}>
        <Skeleton className="h-16 w-16 rounded-xl" />
      </motion.div>

      {/* Company Name */}
      <motion.div animate={shimmerAnimation}>
        <Skeleton className="h-6 w-3/4" />
      </motion.div>

      {/* Description */}
      <motion.div animate={shimmerAnimation} className="space-y-2">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
      </motion.div>

      {/* Info */}
      <motion.div animate={shimmerAnimation} className="space-y-2">
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="h-4 w-2/3" />
      </motion.div>
    </motion.div>
  );
}

// Komponen Skeleton untuk User Card
export function UserCardSkeleton({ delay = 0 }: { delay?: number }) {
  return (
    <motion.div
      {...scaleInAnimation}
      transition={{
        ...scaleInAnimation.transition,
        delay: delay * 0.12,
      }}
      whileInView="animate"
      initial="initial"
      viewport={viewportSettings}
      className="rounded-2xl border border-slate-100 shadow-sm overflow-hidden bg-white p-6 space-y-4 text-center"
    >
      {/* Avatar */}
      <motion.div animate={shimmerAnimation} className="flex justify-center">
        <Skeleton className="h-24 w-24 rounded-full" />
      </motion.div>

      {/* Name */}
      <motion.div animate={shimmerAnimation}>
        <Skeleton className="h-6 w-32 mx-auto" />
      </motion.div>

      {/* Role */}
      <motion.div animate={shimmerAnimation}>
        <Skeleton className="h-4 w-40 mx-auto" />
      </motion.div>

      {/* Bio */}
      <motion.div animate={shimmerAnimation} className="space-y-2">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-4/5 mx-auto" />
      </motion.div>
    </motion.div>
  );
}

// Komponen Skeleton untuk Lamaran Card
export function ApplicationCardSkeleton({ delay = 0 }: { delay?: number }) {
  return (
    <motion.div
      {...fadeInUpAnimation}
      transition={{
        ...fadeInUpAnimation.transition,
        delay: delay * 0.12,
      }}
      whileInView="animate"
      initial="initial"
      viewport={viewportSettings}
      className="rounded-2xl border border-slate-100 shadow-sm overflow-hidden bg-white p-6 space-y-4"
    >
      {/* Status Badge */}
      <motion.div animate={shimmerAnimation}>
        <Skeleton className="h-6 w-24 rounded-full" />
      </motion.div>

      {/* Job Title */}
      <motion.div animate={shimmerAnimation}>
        <Skeleton className="h-6 w-3/4" />
      </motion.div>

      {/* Company */}
      <motion.div animate={shimmerAnimation}>
        <Skeleton className="h-4 w-2/3" />
      </motion.div>

      {/* Date */}
      <motion.div animate={shimmerAnimation}>
        <Skeleton className="h-4 w-40" />
      </motion.div>

      {/* Actions */}
      <motion.div animate={shimmerAnimation} className="flex gap-2 pt-2">
        <Skeleton className="h-10 w-24 rounded-xl" />
        <Skeleton className="h-10 w-24 rounded-xl" />
      </motion.div>
    </motion.div>
  );
}

// Komponen Skeleton untuk Statistics
export function StatisticSkeleton({ delay = 0 }: { delay?: number }) {
  return (
    <motion.div
      {...scaleInAnimation}
      transition={{
        ...scaleInAnimation.transition,
        delay: delay * 0.12,
      }}
      whileInView="animate"
      initial="initial"
      viewport={viewportSettings}
      className="rounded-2xl bg-linear-to-br from-slate-50 to-slate-100 border border-slate-200 p-6 text-center space-y-4"
    >
      {/* Icon */}
      <motion.div animate={shimmerAnimation} className="flex justify-center">
        <Skeleton className="h-12 w-12 rounded-xl" />
      </motion.div>

      {/* Value */}
      <motion.div animate={shimmerAnimation}>
        <Skeleton className="h-8 w-20 mx-auto" />
      </motion.div>

      {/* Label */}
      <motion.div animate={shimmerAnimation}>
        <Skeleton className="h-4 w-32 mx-auto" />
      </motion.div>
    </motion.div>
  );
}

// Komponen Skeleton untuk Hero Section
export function HeroSkeleton() {
  return (
    <motion.div
      {...fadeInUpAnimation}
      whileInView="animate"
      initial="initial"
      viewport={viewportSettings}
      className="max-w-3xl space-y-8 py-12"
    >
      {/* Badge */}
      <Skeleton className="h-10 w-48 rounded-full" />

      {/* Title */}
      <div className="space-y-4">
        <Skeleton className="h-20 w-3/4" />
        <Skeleton className="h-16 w-1/2" />
      </div>

      {/* Description */}
      <div className="space-y-2">
        <Skeleton className="h-6 w-full" />
        <Skeleton className="h-6 w-5/6" />
        <Skeleton className="h-6 w-4/6" />
      </div>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Skeleton className="h-14 w-48 rounded-2xl" />
        <Skeleton className="h-14 w-40 rounded-2xl" />
      </div>

      {/* Stats */}
      <div className="flex flex-wrap gap-8 pt-4 border-t border-slate-200">
        {[1, 2, 3].map((i) => (
          <div key={i} className="space-y-2">
            <Skeleton className="h-8 w-20" />
            <Skeleton className="h-4 w-24" />
          </div>
        ))}
      </div>
    </motion.div>
  );
}

// Komponen Skeleton untuk Table Row
export function TableRowSkeleton({ columns = 4 }: { columns?: number }) {
  return (
    <motion.tr animate={shimmerAnimation}>
      {Array.from({ length: columns }).map((_, i) => (
        <motion.td key={i} className="px-6 py-4">
          <Skeleton className="h-4 w-full" />
        </motion.td>
      ))}
    </motion.tr>
  );
}

// Komponen Skeleton untuk List Item
export function ListItemSkeleton({ delay = 0 }: { delay?: number }) {
  return (
    <motion.div
      {...fadeInUpAnimation}
      transition={{
        ...fadeInUpAnimation.transition,
        delay: delay * 0.12,
      }}
      whileInView="animate"
      initial="initial"
      viewport={viewportSettings}
      className="flex items-center gap-4 p-4 rounded-lg bg-slate-50 border border-slate-100"
    >
      {/* Avatar */}
      <motion.div animate={shimmerAnimation}>
        <Skeleton className="h-12 w-12 rounded-full" />
      </motion.div>

      {/* Content */}
      <div className="flex-1 space-y-2">
        <motion.div animate={shimmerAnimation}>
          <Skeleton className="h-4 w-2/3" />
        </motion.div>
        <motion.div animate={shimmerAnimation}>
          <Skeleton className="h-3 w-1/3" />
        </motion.div>
      </div>

      {/* Action */}
      <motion.div animate={shimmerAnimation}>
        <Skeleton className="h-10 w-24 rounded-lg" />
      </motion.div>
    </motion.div>
  );
}
