"use client";

import { useState, useEffect } from "react";
import { Search, Filter, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

interface FilterSectionProps {
  search: string;
  peran: string;
  status: string;
  angkatan: string;
  angkatanRange: number[];
  onSearchChange: (value: string) => void;
  onFilterChange: (key: string, value: string) => void;
  onApply: () => void;
}

export function FilterSection({
  search,
  peran,
  status,
  angkatan,
  angkatanRange,
  onSearchChange,
  onFilterChange,
  onApply,
}: FilterSectionProps) {
  const [localSearch, setLocalSearch] = useState(search);
  const [localPeran, setLocalPeran] = useState(peran);
  const [localStatus, setLocalStatus] = useState(status);
  const [localAngkatan, setLocalAngkatan] = useState(angkatan);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 640);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    setLocalSearch(search);
  }, [search]);

  useEffect(() => {
    setLocalPeran(peran);
  }, [peran]);

  useEffect(() => {
    setLocalStatus(status);
  }, [status]);

  useEffect(() => {
    setLocalAngkatan(angkatan);
  }, [angkatan]);

  const handleApply = () => {
    // Kirim semua filter yang sudah dipilih
    onSearchChange(localSearch);
    onFilterChange("peran", localPeran);
    onFilterChange("status", localStatus);
    onFilterChange("angkatan", localAngkatan);
    onApply();
  };

  const handleClearAll = () => {
    setLocalSearch("");
    setLocalPeran("");
    setLocalStatus("");
    setLocalAngkatan("");
    onSearchChange("");
    onFilterChange("peran", "");
    onFilterChange("status", "");
    onFilterChange("angkatan", "");
    onApply();
  };

  const handleClearSearch = () => {
    setLocalSearch("");
    onSearchChange("");
    onApply();
  };

  const handleClearPeran = () => {
    setLocalPeran("");
    onFilterChange("peran", "");
    onApply();
  };

  const handleClearStatus = () => {
    setLocalStatus("");
    onFilterChange("status", "");
    onApply();
  };

  const handleClearAngkatan = () => {
    setLocalAngkatan("");
    onFilterChange("angkatan", "");
    onApply();
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleApply();
    }
  };

  const activeFiltersCount = [
    search && search !== "",
    peran && peran !== "",
    status && status !== "",
    angkatan && angkatan !== "",
  ].filter(Boolean).length;

  return (
    <Card className="shadow-sm">
      <CardHeader className="pb-2 sm:pb-3">
        <div className="flex flex-col xs:flex-row xs:items-center xs:justify-between gap-2">
          <div>
            <CardTitle className="text-sm sm:text-base flex items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              Filter Data
            </CardTitle>
            <CardDescription className="text-xs sm:text-sm">Cari dan filter data pengguna</CardDescription>
          </div>
          {activeFiltersCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClearAll}
              className="text-muted-foreground hover:text-foreground h-7 sm:h-8 px-2 sm:px-3 text-xs sm:text-sm"
            >
              <X className="h-3 w-3 mr-1" />
              Clear all ({activeFiltersCount})
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-5 gap-2 sm:gap-3">
          {/* Search Input */}
          <div className="relative col-span-1 xs:col-span-2 lg:col-span-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 sm:h-4 sm:w-4 text-muted-foreground" />
            <Input
              placeholder={isMobile ? "Cari..." : "Cari nama, email, NISN..."}
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              onKeyDown={handleSearchKeyDown}
              className="pl-8 sm:pl-9 text-sm"
            />
          </div>

          {/* Role Filter */}
          <Select value={localPeran} onValueChange={(v) => setLocalPeran(v || "")}>
            <SelectTrigger className={`${localPeran ? "border-primary" : ""} text-sm h-9 sm:h-10`}>
              <SelectValue placeholder="Role" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">Semua Role</SelectItem>
              <SelectItem value="admin">Admin</SelectItem>
              <SelectItem value="siswa">Siswa</SelectItem>
              <SelectItem value="alumni">Alumni</SelectItem>
              <SelectItem value="guru">Guru</SelectItem>
            </SelectContent>
          </Select>

          {/* Status Filter - Pastikan value sesuai dengan enum di database */}
          <Select value={localStatus} onValueChange={(v) => setLocalStatus(v || "")}>
            <SelectTrigger className={`${localStatus ? "border-primary" : ""} text-sm h-9 sm:h-10`}>
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">Semua Status</SelectItem>
              <SelectItem value="SEKOLAH">Sekolah</SelectItem>
              <SelectItem value="KULIAH">Kuliah</SelectItem>
              <SelectItem value="BEKERJA">Bekerja</SelectItem>
              <SelectItem value="MENGANGGUR">Menganggur</SelectItem>
              <SelectItem value="MAGANG">Magang</SelectItem>
            </SelectContent>
          </Select>

          {/* Angkatan Filter */}
          <Select value={localAngkatan} onValueChange={(v) => setLocalAngkatan(v || "")}>
            <SelectTrigger className={`${localAngkatan ? "border-primary" : ""} text-sm h-9 sm:h-10`}>
              <SelectValue placeholder="Angkatan" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">Semua Angkatan</SelectItem>
              {angkatanRange.map((year) => (
                <SelectItem key={year} value={year.toString()}>
                  Angkatan {year}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Apply Button */}
          <Button onClick={handleApply} className="w-full text-sm h-9 sm:h-10">
            <Filter className="h-3.5 w-3.5 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
            Terapkan
          </Button>
        </div>

        {/* Active Filters Display */}
        {activeFiltersCount > 0 && (
          <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-3 sm:mt-4 pt-3 sm:pt-4 border-t">
            {search && (
              <Badge variant="secondary" className="gap-1 text-xs">
                Search: {search.length > 20 ? search.slice(0, 20) + "..." : search}
                <X className="h-3 w-3 cursor-pointer hover:text-destructive" onClick={handleClearSearch} />
              </Badge>
            )}
            {peran && (
              <Badge variant="secondary" className="gap-1 text-xs">
                Role: {peran}
                <X className="h-3 w-3 cursor-pointer hover:text-destructive" onClick={handleClearPeran} />
              </Badge>
            )}
            {status && (
              <Badge variant="secondary" className="gap-1 text-xs">
                Status: {status === "SEKOLAH" ? "Sekolah" : status === "KULIAH" ? "Kuliah" : status === "BEKERJA" ? "Bekerja" : status === "MENGANGGUR" ? "Menganggur" : "Magang"}
                <X className="h-3 w-3 cursor-pointer hover:text-destructive" onClick={handleClearStatus} />
              </Badge>
            )}
            {angkatan && (
              <Badge variant="secondary" className="gap-1 text-xs">
                Angkatan: {angkatan}
                <X className="h-3 w-3 cursor-pointer hover:text-destructive" onClick={handleClearAngkatan} />
              </Badge>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}