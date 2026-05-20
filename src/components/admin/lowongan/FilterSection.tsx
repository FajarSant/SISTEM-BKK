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
  tipe: string;
  onSearchChange: (value: string) => void;
  onFilterChange: (key: string, value: string) => void;
  onApply: () => void;
}

export function FilterSection({
  search,
  tipe,
  onSearchChange,
  onFilterChange,
  onApply,
}: FilterSectionProps) {
  const [localSearch, setLocalSearch] = useState(search);
  const [localTipe, setLocalTipe] = useState(tipe);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 640);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Sync local state with props
  useEffect(() => {
    setLocalSearch(search);
  }, [search]);

  useEffect(() => {
    setLocalTipe(tipe);
  }, [tipe]);

  const handleApply = () => {
    // Kirim semua filter yang sudah dipilih
    onSearchChange(localSearch);
    onFilterChange("tipe", localTipe);
    onApply();
  };

  const handleClearAll = () => {
    setLocalSearch("");
    setLocalTipe("");
    onSearchChange("");
    onFilterChange("tipe", "");
    onApply();
  };

  const handleClearSearch = () => {
    setLocalSearch("");
    onSearchChange("");
    onApply();
  };

  const handleClearTipe = () => {
    setLocalTipe("");
    onFilterChange("tipe", "");
    onApply();
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleApply();
    }
  };

  const handleTipeChange = (value: string | null) => {
    setLocalTipe(value || "");
  };

  const activeFiltersCount = [
    search && search !== "",
    tipe && tipe !== "",
  ].filter(Boolean).length;

  return (
    <Card className="shadow-sm">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-base flex items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              Filter Data
            </CardTitle>
            <CardDescription>Cari dan filter data lowongan</CardDescription>
          </div>
          {activeFiltersCount > 0 && (
            <Button variant="ghost" size="sm" onClick={handleClearAll}>
              <X className="h-3 w-3 mr-1" />
              Clear all ({activeFiltersCount})
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {/* Search Input */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder={isMobile ? "Cari..." : "Cari judul lowongan..."}
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              className="pl-9"
              onKeyDown={handleSearchKeyDown}
            />
          </div>

          {/* Tipe Pekerjaan Filter */}
          <Select value={localTipe} onValueChange={handleTipeChange}>
            <SelectTrigger className={localTipe ? "border-primary" : ""}>
              <SelectValue placeholder="Tipe Pekerjaan" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">Semua Tipe</SelectItem>
              <SelectItem value="FULLTIME">Full Time</SelectItem>
              <SelectItem value="PARTTIME">Part Time</SelectItem>
              <SelectItem value="MAGANG">Magang</SelectItem>
              <SelectItem value="FREELANCE">Freelance</SelectItem>
              <SelectItem value="KONTRAK">Kontrak</SelectItem>
            </SelectContent>
          </Select>

          {/* Apply Button */}
          <Button onClick={handleApply} className="w-full">
            <Filter className="h-4 w-4 mr-2" />
            Terapkan
          </Button>
        </div>

        {/* Active Filters Display */}
        {activeFiltersCount > 0 && (
          <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t">
            {search && (
              <Badge variant="secondary" className="gap-1">
                Search: {search.length > 20 ? search.slice(0, 20) + "..." : search}
                <X className="h-3 w-3 cursor-pointer hover:text-destructive" onClick={handleClearSearch} />
              </Badge>
            )}
            {tipe && (
              <Badge variant="secondary" className="gap-1">
                Tipe: {tipe === "FULLTIME" ? "Full Time" : tipe === "PARTTIME" ? "Part Time" : tipe === "MAGANG" ? "Magang" : tipe === "FREELANCE" ? "Freelance" : "Kontrak"}
                <X className="h-3 w-3 cursor-pointer hover:text-destructive" onClick={handleClearTipe} />
              </Badge>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}