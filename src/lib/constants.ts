import {
  Shield,
  GraduationCap,
  Users,
  BookOpen,
  School,
  Building,
  Briefcase,
  UserX,
  Clock,
  TrendingUp,
  Calendar
} from "lucide-react";


export const ROLE_CONFIG: Record<string, { label: string; color: string; bgColor: string; icon: any }> = {
  admin: { label: "Admin", color: "text-red-600", bgColor: "bg-red-50", icon: Shield },
  siswa: { label: "Siswa", color: "text-blue-600", bgColor: "bg-blue-50", icon: GraduationCap },
  alumni: { label: "Alumni", color: "text-emerald-600", bgColor: "bg-emerald-50", icon: Users },
  guru: { label: "Guru", color: "text-purple-600", bgColor: "bg-purple-50", icon: BookOpen },
};

export const STATUS_CONFIG: Record<string, { label: string; color: string; icon: any }> = {
  SEKOLAH: { label: "Sekolah", color: "bg-blue-100 text-blue-700", icon: School },
  KULIAH: { label: "Kuliah", color: "bg-purple-100 text-purple-700", icon: Building },
  BEKERJA: { label: "Bekerja", color: "bg-emerald-100 text-emerald-700", icon: Briefcase },
  MENGANGGUR: { label: "Menganggur", color: "bg-rose-100 text-rose-700", icon: UserX },
  MAGANG: { label: "Magang", color: "bg-amber-100 text-amber-700", icon: Briefcase },
};

export const JURUSAN_LIST = [
  "RPL", "TKJ", "MM", "AKL", "OTKP", "BDP", "TBSM", "TKR", "TITL", "TKRO"
];

export const getAngkatanRange = () => {
  const currentYear = new Date().getFullYear();
  const endYear = currentYear - 1;
  const startYear = endYear - 4;
  const years = [];
  for (let year = startYear; year <= endYear; year++) {
    years.push(year);
  }
  return years;
};

export const TIPE_PEKERJAAN_CONFIG: Record<string, { label: string; color: string; icon: any }> = {
  FULLTIME: { label: "Full Time", color: "bg-blue-500", icon: Briefcase },
  PARTTIME: { label: "Part Time", color: "bg-green-500", icon: Clock },
  MAGANG: { label: "Magang", color: "bg-yellow-500", icon: TrendingUp },
  FREELANCE: { label: "Freelance", color: "bg-purple-500", icon: Users },
  KONTRAK: { label: "Kontrak", color: "bg-orange-500", icon: Calendar },
};