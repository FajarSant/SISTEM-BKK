// components/AdminSidebar.tsx
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Briefcase,
  Building2,
  Settings,
  Users,
  Bookmark,
  FileText,
  Bell,
  BarChart3,
  LogOut,
  HelpCircle,
  ChevronDown,
  UserCircle,
  Award,
  Download,
  TrendingUp,
  Loader2,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import Swal from "sweetalert2";

// Types
interface UserData {
  id: string;
  nama: string;
  email: string;
  peran: string;
  avatar?: string | null;
}

interface MenuItem {
  title: string;
  icon: React.ElementType;
  href: string;
  badge?: string;
}

// Menu Data
const MAIN_MENUS: MenuItem[] = [
  { title: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
  { title: "Lowongan", icon: Briefcase, href: "/lowongan" },
  { title: "Perusahaan", icon: Building2, href: "/perusahaan" },
];

const USER_MENUS: MenuItem[] = [
  { title: "Tersimpan", icon: Bookmark, href: "/bookmarks" },
  { title: "Lamaran", icon: FileText, href: "/applications" },
  { title: "Notifikasi", icon: Bell, href: "/notifications", badge: "3" },
];

const COMPANY_MENUS: MenuItem[] = [
  { title: "Lowongan", icon: Briefcase, href: "/perusahaan/lowongan" },
  { title: "Pelamar", icon: Users, href: "/perusahaan/pelamar", badge: "12" },
  { title: "Statistik", icon: BarChart3, href: "/perusahaan/statistik" },
];

const RESOURCE_MENUS: MenuItem[] = [
  { title: "Panduan Karir", icon: TrendingUp, href: "/career-guide" },
  { title: "Template CV", icon: Download, href: "/cv-templates" },
  { title: "Sertifikasi", icon: Award, href: "/certifications" },
];

const SETTINGS_MENUS: MenuItem[] = [
  { title: "Profil", icon: UserCircle, href: "/profile" },
  { title: "Pengaturan", icon: Settings, href: "/settings" },
  { title: "Bantuan", icon: HelpCircle, href: "/help" },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    try {
      const res = await fetch("/api/auth/me");
      const json = await res.json();
      if (json.success) {
        setUser(json.data?.pengguna || json.data);
      }
    } catch (error) {
      console.error("Failed to fetch user:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    const result = await Swal.fire({
      title: "Keluar?",
      text: "Apakah Anda yakin ingin keluar?",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#64748b",
      confirmButtonText: "Ya, Keluar",
      cancelButtonText: "Batal",
    });

    if (result.isConfirmed) {
      try {
        await fetch("/api/auth/logout", { method: "POST" });
        router.push("/login");
      } catch (error) {
        console.error("Logout error:", error);
      }
    }
  };

  const isActive = (href: string) => {
    if (href === "/") return pathname === href;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const getUserInitials = () => {
    if (!user?.nama) return "U";
    return user.nama
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const role = user?.peran || "alumni";
  const isAlumniOrSiswa = role === "siswa" || role === "alumni";
  const isPerusahaan = role === "perusahaan";

  if (loading) {
    return (
      <Sidebar className="border-r border-slate-100 bg-white">
        <SidebarHeader className="px-4 py-5 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-slate-200 animate-pulse" />
            <div className="h-4 w-24 bg-slate-200 rounded animate-pulse" />
          </div>
        </SidebarHeader>
        <SidebarContent className="px-3 py-4">
          <div className="flex justify-center py-12">
            <Loader2 className="h-5 w-5 animate-spin text-slate-400" />
          </div>
        </SidebarContent>
      </Sidebar>
    );
  }

  return (
    <Sidebar className="border-r border-slate-100 bg-white">
      {/* Logo */}
      <SidebarHeader className="px-4 py-5 border-b border-slate-100">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-lg bg-blue-600 flex items-center justify-center">
            <Briefcase className="h-4 w-4 text-white" />
          </div>
          <span className="font-semibold text-slate-800">BKK SMK</span>
        </Link>
      </SidebarHeader>

      {/* Menu Content */}
      <SidebarContent className="px-3 py-4">
        <div className="space-y-6">
          {/* Main Menu */}
          <div className="space-y-1">
            {MAIN_MENUS.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all duration-200 ${
                    active
                      ? "bg-blue-50 text-blue-600"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <Icon className="h-4.5 w-4.5" strokeWidth={1.75} />
                  <span>{item.title}</span>
                </Link>
              );
            })}
          </div>

          {/* User Menu */}
          {isAlumniOrSiswa && (
            <div className="space-y-1">
              <div className="px-3 pt-2 pb-1">
                <span className="text-[10px] font-medium text-slate-400 uppercase tracking-wider">
                  Aktivitas
                </span>
              </div>
              {USER_MENUS.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.title}
                    href={item.href}
                    className={`flex items-center justify-between gap-3 px-3 py-2 rounded-lg text-sm transition-all duration-200 ${
                      active
                        ? "bg-blue-50 text-blue-600"
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="h-4.5 w-4.5" strokeWidth={1.75} />
                      <span>{item.title}</span>
                    </div>
                    {item.badge && (
                      <Badge className="bg-red-500 text-white text-[10px] px-1.5 py-0 h-5 rounded-full">
                        {item.badge}
                      </Badge>
                    )}
                  </Link>
                );
              })}
            </div>
          )}

          {/* Company Menu */}
          {isPerusahaan && (
            <div className="space-y-1">
              <div className="px-3 pt-2 pb-1">
                <span className="text-[10px] font-medium text-slate-400 uppercase tracking-wider">
                  Kelola
                </span>
              </div>
              {COMPANY_MENUS.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.title}
                    href={item.href}
                    className={`flex items-center justify-between gap-3 px-3 py-2 rounded-lg text-sm transition-all duration-200 ${
                      active
                        ? "bg-blue-50 text-blue-600"
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="h-4.5 w-4.5" strokeWidth={1.75} />
                      <span>{item.title}</span>
                    </div>
                    {item.badge && (
                      <Badge className="bg-red-500 text-white text-[10px] px-1.5 py-0 h-5 rounded-full">
                        {item.badge}
                      </Badge>
                    )}
                  </Link>
                );
              })}
            </div>
          )}

          {/* Resources */}
          <div className="space-y-1">
            <div className="px-3 pt-2 pb-1">
              <span className="text-[10px] font-medium text-slate-400 uppercase tracking-wider">
                Sumber Daya
              </span>
            </div>
            {RESOURCE_MENUS.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all duration-200 ${
                    active
                      ? "bg-blue-50 text-blue-600"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <Icon className="h-4.5 w-4.5" strokeWidth={1.75} />
                  <span>{item.title}</span>
                </Link>
              );
            })}
          </div>

          {/* Settings */}
          <div className="space-y-1">
            <div className="px-3 pt-2 pb-1">
              <span className="text-[10px] font-medium text-slate-400 uppercase tracking-wider">
                Lainnya
              </span>
            </div>
            {SETTINGS_MENUS.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all duration-200 ${
                    active
                      ? "bg-blue-50 text-blue-600"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <Icon className="h-4.5 w-4.5" strokeWidth={1.75} />
                  <span>{item.title}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </SidebarContent>

      {/* User Profile Footer */}
      <SidebarFooter className="border-t border-slate-100 p-4">
        <div className="flex items-center gap-3">
          <Avatar className="h-9 w-9">
            {user?.avatar ? (
              <AvatarImage src={user.avatar} />
            ) : (
              <AvatarFallback className="bg-blue-100 text-blue-600 text-xs font-medium">
                {getUserInitials()}
              </AvatarFallback>
            )}
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-slate-800 truncate">
              {user?.nama || "Pengguna"}
            </p>
            <p className="text-xs text-slate-400 truncate">
              {user?.email || "user@example.com"}
            </p>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger >
              {/* ✅ Gunakan div atau span, BUKAN button */}
              <div className="h-7 w-7 rounded-md flex items-center justify-center hover:bg-slate-100 transition-colors cursor-pointer">
                <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
              </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="w-48 rounded-xl border-slate-100"
            >
              <DropdownMenuItem >
                <Link href="/profile" className="cursor-pointer">
                  <UserCircle className="mr-2 h-4 w-4" />
                  Profil
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem >
                <Link href="/settings" className="cursor-pointer">
                  <Settings className="mr-2 h-4 w-4" />
                  Pengaturan
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={handleLogout}
                className="text-red-500 cursor-pointer"
              >
                <LogOut className="mr-2 h-4 w-4" />
                Keluar
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
