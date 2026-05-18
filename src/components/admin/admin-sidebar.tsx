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
  History,
  Upload,
  FileUp,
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
  roles?: string[]; // Roles yang bisa mengakses menu ini
}

// Menu Data untuk Admin
const ADMIN_MAIN_MENUS: MenuItem[] = [
  { title: "Dashboard", icon: LayoutDashboard, href: "/admin/dashboard" },
  { title: "Pengguna", icon: Users, href: "/admin/pengguna" },
  { title: "Lowongan", icon: Briefcase, href: "/admin/lowongan" },
  { title: "Perusahaan", icon: Building2, href: "/admin/perusahaan" },
  { title: "Riwayat Siswa", icon: History, href: "/admin/riwayat-status" },
];

const ADMIN_MANAGE_MENUS: MenuItem[] = [
  { title: "Import Pengguna", icon: Upload, href: "/admin/import-pengguna" },
  { title: "Import Lowongan", icon: Upload, href: "/admin/import-lowongan" },
];

const ADMIN_SETTINGS_MENUS: MenuItem[] = [
  { title: "Profil", icon: UserCircle, href: "/admin/profile" },
  { title: "Pengaturan", icon: Settings, href: "/admin/settings" },
  { title: "Bantuan", icon: HelpCircle, href: "/admin/help" },
];

// Cache untuk user data
let userDataCache: UserData | null = null;

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<UserData | null>(userDataCache);
  const [loading, setLoading] = useState(!userDataCache);

  useEffect(() => {
    if (!userDataCache) {
      fetchUserData();
    }
  }, []);

  const fetchUserData = async () => {
    try {
      const res = await fetch("/api/auth/me");
      const json = await res.json();
      if (json.success) {
        const userData = json.data?.pengguna || json.data;
        userDataCache = userData;
        setUser(userData);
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
      heightAuto: false,
    });

    if (result.isConfirmed) {
      try {
        await fetch("/api/auth/logout", { method: "POST" });
        router.push("/login");
        router.refresh();
      } catch (error) {
        console.error("Logout error:", error);
        Swal.fire({
          title: "Error!",
          text: "Gagal keluar, silakan coba lagi",
          icon: "error",
          heightAuto: false,
        });
      }
    }
  };

  const isActive = (href: string) => {
    if (href === "/admin/dashboard") return pathname === href;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const getUserInitials = () => {
    if (!user?.nama) return "A";
    return user.nama
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  // Cek apakah user adalah admin
  const isAdmin = user?.peran === "admin";

  // Redirect jika bukan admin
  useEffect(() => {
    if (!loading && !isAdmin && user) {
      router.push("/dashboard");
    }
  }, [loading, isAdmin, user, router]);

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

  if (!isAdmin) {
    return null;
  }

  return (
    <Sidebar className="border-r border-slate-100 bg-white">
      {/* Logo */}
      <SidebarHeader className="px-4 py-5 border-b border-slate-100">
        <Link href="/admin/dashboard" className="flex items-center gap-2.5 group">
          <div className="h-8 w-8 rounded-lg bg-blue-600 flex items-center justify-center shadow-sm transition-all group-hover:shadow-md">
            <Briefcase className="h-4 w-4 text-white" />
          </div>
          <span className="font-semibold text-slate-800">BKK Admin</span>
        </Link>
      </SidebarHeader>

      {/* Menu Content */}
      <SidebarContent className="px-3 py-4">
        <nav className="space-y-6">
          {/* Main Menu */}
          <div className="space-y-1">
            <div className="px-3 pt-2 pb-1">
              <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                Menu Utama
              </span>
            </div>
            {ADMIN_MAIN_MENUS.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    active
                      ? "bg-blue-50 text-blue-600"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <Icon className="h-4.5 w-4.5" strokeWidth={1.75} />
                  <span>{item.title}</span>
                  {item.badge && (
                    <Badge className="ml-auto bg-red-500 text-white text-[10px] px-1.5 py-0 h-5 rounded-full">
                      {item.badge}
                    </Badge>
                  )}
                </Link>
              );
            })}
          </div>

          {/* Kelola Menu */}
          <div className="space-y-1">
            <div className="px-3 pt-2 pb-1">
              <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                Kelola
              </span>
            </div>
            {ADMIN_MANAGE_MENUS.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    active
                      ? "bg-blue-50 text-blue-600"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <Icon className="h-4.5 w-4.5" strokeWidth={1.75} />
                  <span>{item.title}</span>
                  {item.badge && (
                    <Badge className="ml-auto bg-red-500 text-white text-[10px] px-1.5 py-0 h-5 rounded-full">
                      {item.badge}
                    </Badge>
                  )}
                </Link>
              );
            })}
          </div>

          {/* Settings Menu */}
          <div className="space-y-1">
            <div className="px-3 pt-2 pb-1">
              <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                Pengaturan
              </span>
            </div>
            {ADMIN_SETTINGS_MENUS.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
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
        </nav>
      </SidebarContent>

      {/* User Profile Footer */}
      <SidebarFooter className="border-t border-slate-100 p-4">
        <div className="flex items-center gap-3">
          <Avatar className="h-9 w-9 ring-2 ring-slate-100 transition-all">
            {user?.avatar ? (
              <AvatarImage src={user.avatar} alt={user.nama} />
            ) : (
              <AvatarFallback className="bg-blue-100 text-blue-600 text-xs font-medium">
                {getUserInitials()}
              </AvatarFallback>
            )}
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-slate-800 truncate">
              {user?.nama || "Administrator"}
            </p>
            <p className="text-xs text-slate-400 truncate">
              {user?.email || "admin@bkk.com"}
            </p>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger className="h-7 w-7 rounded-md flex items-center justify-center hover:bg-slate-100 transition-colors cursor-pointer data-[state=open]:bg-slate-100 outline-none">
              <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="w-48 rounded-xl border-slate-100 shadow-lg"
            >
              <DropdownMenuItem >
                <Link href="/admin/profile" className="cursor-pointer">
                  <UserCircle className="mr-2 h-4 w-4" />
                  <span>Profil</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem >
                <Link href="/admin/settings" className="cursor-pointer">
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Pengaturan</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={handleLogout}
                className="text-red-500 cursor-pointer focus:text-red-500"
              >
                <LogOut className="mr-2 h-4 w-4" />
                <span>Keluar</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}