"use client";

import { useEffect, useState, useCallback, useMemo } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Briefcase,
  Building2,
  Settings,
  Users,
  LogOut,
  HelpCircle,
  ChevronDown,
  UserCircle,
  History,
  Upload,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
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
import { Skeleton } from "@/components/ui/skeleton";
import { getSession } from "@/lib/session-actions";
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



// Menu Item Component
const MenuItemLink = ({
  item,
  isActive,
}: {
  item: MenuItem;
  isActive: boolean;
}) => {
  const Icon = item.icon;

  return (
    <Link
      href={item.href}
      className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
        isActive
          ? "bg-blue-50 text-blue-600"
          : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
      }`}
    >
      <Icon className="h-4.5 w-4.5 shrink-0" strokeWidth={1.75} />
      <span className="flex-1">{item.title}</span>
      {item.badge && (
        <Badge className="ml-auto bg-red-500 text-white text-[10px] px-1.5 py-0 h-5 rounded-full">
          {item.badge}
        </Badge>
      )}
    </Link>
  );
};

// Menu Section Component
const MenuSection = ({
  title,
  items,
  isActive,
}: {
  title: string;
  items: MenuItem[];
  isActive: (href: string) => boolean;
}) => (
  <div className="space-y-1">
    <div className="px-3 pt-2 pb-1">
      <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
        {title}
      </span>
    </div>
    {items.map((item) => (
      <MenuItemLink
        key={item.title}
        item={item}
        isActive={isActive(item.href)}
      />
    ))}
  </div>
);

// Skeleton Components
const SidebarSkeleton = () => (
  <Sidebar className="border-r border-slate-100 bg-white">
    {/* Header Skeleton */}
    <SidebarHeader className="px-4 py-5 border-b border-slate-100">
      <div className="flex items-center gap-2.5">
        <Skeleton className="h-8 w-8 rounded-lg" />
        <Skeleton className="h-4 w-24" />
      </div>
    </SidebarHeader>

    {/* Content Skeleton */}
    <SidebarContent className="px-3 py-4">
      <div className="space-y-6">
        {/* Main Menu Skeleton */}
        <div className="space-y-1">
          <div className="px-3 pt-2 pb-1">
            <Skeleton className="h-3 w-16" />
          </div>
          {[...Array(5)].map((_, i) => (
            <div key={i} className="flex items-center gap-3 px-3 py-2">
              <Skeleton className="h-4.5 w-4.5 rounded" />
              <Skeleton className="h-4 flex-1" />
            </div>
          ))}
        </div>

        {/* Manage Menu Skeleton */}
        <div className="space-y-1">
          <div className="px-3 pt-2 pb-1">
            <Skeleton className="h-3 w-16" />
          </div>
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex items-center gap-3 px-3 py-2">
              <Skeleton className="h-4.5 w-4.5 rounded" />
              <Skeleton className="h-4 flex-1" />
            </div>
          ))}
        </div>

        {/* Settings Menu Skeleton */}
        <div className="space-y-1">
          <div className="px-3 pt-2 pb-1">
            <Skeleton className="h-3 w-16" />
          </div>
          {[...Array(3)].map((_, i) => (
            <div key={i} className="flex items-center gap-3 px-3 py-2">
              <Skeleton className="h-4.5 w-4.5 rounded" />
              <Skeleton className="h-4 flex-1" />
            </div>
          ))}
        </div>
      </div>
    </SidebarContent>

    {/* Footer Skeleton */}
    <SidebarFooter className="border-t border-slate-100 p-4">
      <div className="flex items-center gap-3">
        <Skeleton className="h-9 w-9 rounded-full" />
        <div className="flex-1 space-y-1">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-3 w-20" />
        </div>
        <Skeleton className="h-7 w-7 rounded-md" />
      </div>
    </SidebarFooter>

    <SidebarRail />
  </Sidebar>
);

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);

  // Load user data from session
  useEffect(() => {
    const loadUser = async () => {
      try {
        const session = await getSession();
        if (session && session.peran === "admin") {
          setUser({
            id: session.pengguna_id,
            nama: session.nama || "Administrator",
            email: session.email || "admin@bkk.com",
            peran: session.peran,
          });
        } else if (session && session.peran !== "admin") {
          router.push("/dashboard");
        }
      } catch (error) {
        console.error("Failed to load user:", error);
      } finally {
        setLoading(false);
      }
    };
    loadUser();
  }, [router]);

  // Check if current route is active
  const isActive = useCallback(
    (href: string) => {
      if (href === "/admin/dashboard") return pathname === href;
      return pathname === href || pathname.startsWith(`${href}/`);
    },
    [pathname],
  );

  // Get user initials for avatar
  const userInitials = useMemo(() => {
    if (!user?.nama) return "A";
    return user.nama
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  }, [user?.nama]);

  // Handle logout with SweetAlert
  const handleLogout = useCallback(async () => {
    const result = await Swal.fire({
      title: "Keluar?",
      text: "Apakah Anda yakin ingin keluar?",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#3b82f6",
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
          confirmButtonColor: "#ef4444",
          heightAuto: false,
        });
      }
    }
  }, [router]);

  // Show skeleton while loading
  if (loading) {
    return <SidebarSkeleton />;
  }

  // Don't render if not admin
  if (!user || user.peran !== "admin") {
    return null;
  }

  return (
    <Sidebar className="border-r border-slate-100 bg-white shadow-sm">
      {/* Logo */}
      <SidebarHeader className="px-4 py-5 border-b border-slate-100">
        <Link
          href="/admin/dashboard"
          className="flex items-center gap-2.5 group"
        >
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-sm transition-all group-hover:shadow-md">
            <Briefcase className="h-4 w-4 text-white" />
          </div>
          <span className="font-semibold text-slate-800">BKK Admin</span>
        </Link>
      </SidebarHeader>

      {/* Navigation Content */}
      <SidebarContent className="px-3 py-4">
        <nav className="space-y-6">
          <MenuSection
            title="Menu Utama"
            items={ADMIN_MAIN_MENUS}
            isActive={isActive}
          />
          <MenuSection
            title="Kelola Data"
            items={ADMIN_MANAGE_MENUS}
            isActive={isActive}
          />
          
        </nav>
      </SidebarContent>

      {/* User Profile Footer */}
      {/* User Profile Footer */}
      <SidebarFooter className="border-t border-slate-100 p-4">
        <DropdownMenu>
          <DropdownMenuTrigger>
            <div className="w-full flex items-center gap-3 p-2 -m-2 rounded-lg cursor-pointer group hover:bg-slate-50 transition-all duration-200">
              <Avatar className="h-9 w-9 ring-2 ring-slate-100 transition-all group-hover:ring-blue-300">
                {user.avatar ? (
                  <AvatarImage src={user.avatar} alt={user.nama} />
                ) : (
                  <AvatarFallback className="bg-gradient-to-r from-blue-100 to-blue-200 text-blue-700 text-xs font-medium">
                    {userInitials}
                  </AvatarFallback>
                )}
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-slate-800 truncate group-hover:text-blue-600 transition-colors">
                  {user.nama}
                </p>
                <p className="text-xs text-slate-400 truncate">{user.email}</p>
              </div>
              <ChevronDown className="h-3.5 w-3.5 text-slate-400 transition-all duration-200 group-hover:rotate-180 group-hover:text-blue-500" />
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="w-56 rounded-xl border-slate-100 shadow-lg mt-1"
          >
            <DropdownMenuItem>
              <Link href="/admin/profile" className="cursor-pointer">
                <UserCircle className="mr-2 h-4 w-4" />
                <span>Profil Saya</span>
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Link href="/admin/settings" className="cursor-pointer">
                <Settings className="mr-2 h-4 w-4" />
                <span>Pengaturan</span>
              </Link>
            </DropdownMenuItem>
            <div className="h-px bg-slate-100 my-1" />
            <DropdownMenuItem
              onClick={handleLogout}
              className="text-red-500 cursor-pointer focus:text-red-500"
            >
              <LogOut className="mr-2 h-4 w-4" />
              <span>Keluar</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
