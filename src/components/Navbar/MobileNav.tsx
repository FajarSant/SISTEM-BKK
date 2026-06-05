"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Menu,
  GraduationCap,
  LogOut,
  User,
  LayoutDashboard,
  Settings,
  Briefcase,
  Bookmark,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import Swal from "sweetalert2";

interface NavLink {
  name: string;
  href: string;
}

interface MobileNavProps {
  navLinks: NavLink[];
  pathname: string;
  user: any;
}

export function MobileNav({ navLinks, pathname, user }: MobileNavProps) {
  const { logout } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    const result = await Swal.fire({
      title: "Apakah Anda yakin?",
      text: "Anda akan keluar dari akun Anda",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Ya, Keluar",
      cancelButtonText: "Batal",
      reverseButtons: true,
      customClass: {
        popup: "rounded-xl",
        title: "text-lg font-semibold",
        confirmButton: "bg-red-600 hover:bg-red-700",
        cancelButton: "bg-blue-600 hover:bg-blue-700",
      },
    });

    if (result.isConfirmed) {
      try {
        await logout();

        await Swal.fire({
          title: "Berhasil Keluar!",
          text: "Anda telah berhasil keluar dari akun",
          icon: "success",
          timer: 1500,
          showConfirmButton: false,
          customClass: {
            popup: "rounded-xl",
          },
        });

        router.push("/login");
        router.refresh();
      } catch (error) {
        Swal.fire({
          title: "Error!",
          text: "Gagal keluar dari akun. Silakan coba lagi.",
          icon: "error",
          confirmButtonText: "OK",
          customClass: {
            popup: "rounded-xl",
            confirmButton: "bg-red-600 hover:bg-red-700",
          },
        });
      }
    }
  };

  const getUserInitials = () => {
    if (user?.nama) {
      return user.nama
        .split(" ")
        .map((n: string) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);
    }
    return user?.email?.charAt(0).toUpperCase() || "U";
  };

  // Cek apakah user adalah admin
  const isAdmin = user?.peran === "admin" || user?.role === "admin" || user?.peran === "Admin";

  return (
    <div className="md:hidden">
      <Sheet>
        <SheetTrigger>
          <div className="inline-flex items-center justify-center rounded-md h-9 w-9 hover:bg-accent hover:text-accent-foreground cursor-pointer transition-colors">
            <Menu className="h-5 w-5" />
            <span className="sr-only">Open menu</span>
          </div>
        </SheetTrigger>

        <SheetContent side="right" className="w-70 sm:w-[320px] p-0">
          <SheetHeader className="p-4 border-b">
            <div className="flex items-center gap-2">
              <div className="rounded-lg bg-gradient-to-br from-primary to-primary/80 p-1.5">
                <GraduationCap className="h-4 w-4 text-white" />
              </div>
              <SheetTitle>BKK SMK</SheetTitle>
            </div>
          </SheetHeader>

          <div className="flex flex-col h-[calc(100vh-4rem)]">
            {/* User Info */}
            {user && (
              <div className="p-4 border-b bg-primary/5">
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10 border-2 border-primary/20">
                    <AvatarImage
                      src={user.avatar}
                      alt={user.nama || user.email}
                    />
                    <AvatarFallback className="bg-primary/10 text-primary text-sm font-semibold">
                      {getUserInitials()}
                    </AvatarFallback>
                  </Avatar>

                  <div className="flex flex-col flex-1 min-w-0">
                    <span className="text-sm font-semibold truncate">
                      {user.nama}
                    </span>
                    <span className="text-xs text-muted-foreground truncate">
                      {user.email}
                    </span>
                    <span className="text-xs text-primary/70 mt-0.5 capitalize">
                      {user.peran || user.role || "User"}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto p-4">
              <div className="flex flex-col gap-1">
                {/* Menu Utama */}
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 px-3">
                  Menu Utama
                </p>
                {navLinks.map((link) => {
                  const isActive = pathname === link.href;

                  return (
                    <SheetClose key={link.name}>
                      <Link
                        href={link.href}
                        className={`flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                          isActive
                            ? "bg-primary/10 text-primary"
                            : "hover:bg-accent hover:translate-x-0.5"
                        }`}
                      >
                        {link.name}
                        {isActive && (
                          <div className="ml-auto w-1 h-5 rounded-full bg-primary" />
                        )}
                      </Link>
                    </SheetClose>
                  );
                })}
              </div>

              {/* Menu untuk User yang sudah login */}
              {user && (
                <>
                  <Separator className="my-4" />
                  <div className="flex flex-col gap-1">
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 px-3">
                      Manajemen Lamaran
                    </p>
                    
                    {/* Lamaran Saya */}
                    <SheetClose>
                      <Link
                        href="/applications"
                        className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm hover:bg-accent transition-all"
                      >
                        <Briefcase className="h-4 w-4" />
                        Lamaran Saya
                      </Link>
                    </SheetClose>

                    {/* Lowongan Tersimpan */}
                    <SheetClose>
                      <Link
                        href="/saved-jobs"
                        className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm hover:bg-accent transition-all"
                      >
                        <Bookmark className="h-4 w-4" />
                        Lowongan Tersimpan
                      </Link>
                    </SheetClose>
                  </div>

                  {/* Menu Admin (hanya untuk admin) */}
                  {isAdmin && (
                    <>
                      <Separator className="my-4" />
                      <div className="flex flex-col gap-1">
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 px-3">
                          Admin Panel
                        </p>
                        
                        {/* Dashboard Admin */}
                        <SheetClose>
                          <Link
                            href="/admin/dashboard"
                            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm hover:bg-accent transition-all"
                          >
                            <LayoutDashboard className="h-4 w-4" />
                            Dashboard Admin
                          </Link>
                        </SheetClose>

                        {/* Pengaturan */}
                        <SheetClose>
                          <Link
                            href="/admin/settings"
                            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm hover:bg-accent transition-all"
                          >
                            <Settings className="h-4 w-4" />
                            Pengaturan
                          </Link>
                        </SheetClose>
                      </div>
                    </>
                  )}

                  {/* Menu Profile */}
                  <Separator className="my-4" />
                  <div className="flex flex-col gap-1">
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 px-3">
                      Akun Saya
                    </p>
                    
                    {/* Profile */}
                    <SheetClose>
                      <Link
                        href="/profile"
                        className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm hover:bg-accent transition-all"
                      >
                        <User className="h-4 w-4" />
                        Profil Saya
                      </Link>
                    </SheetClose>
                  </div>
                </>
              )}
            </nav>

            {/* Action */}
            <div className="p-4 border-t">
              {user ? (
                <Button
                  onClick={handleLogout}
                  variant="destructive"
                  className="w-full gap-2"
                  size="sm"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </Button>
              ) : (
                <SheetClose>
                  <Link href="/login">
                    <Button variant="outline" className="w-full">
                      Masuk
                    </Button>
                  </Link>
                </SheetClose>
              )}
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}