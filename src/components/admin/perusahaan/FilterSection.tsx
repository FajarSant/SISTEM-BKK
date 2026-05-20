"use client";

import { useState, useEffect } from "react";
import { Search, Filter, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface FilterSectionProps {
  search: string;
  onSearchChange: (value: string) => void;
  onApply: () => void;
}

export function FilterSection({
  search,
  onSearchChange,
  onApply,
}: FilterSectionProps) {
  const [localSearch, setLocalSearch] = useState(search);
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

  const handleApply = () => {
    onSearchChange(localSearch);
    onApply();
  };

  const handleClearSearch = () => {
    setLocalSearch("");
    onSearchChange("");
    onApply();
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleApply();
    }
  };

  const activeFiltersCount = search && search !== "" ? 1 : 0;

  return (
    <Card className="shadow-sm">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-base flex items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              Filter Data
            </CardTitle>
            <CardDescription>Cari dan filter data perusahaan</CardDescription>
          </div>
          {activeFiltersCount > 0 && (
            <Button variant="ghost" size="sm" onClick={handleClearSearch}>
              <X className="h-3 w-3 mr-1" />
              Clear all ({activeFiltersCount})
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="relative md:col-span-2">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder={isMobile ? "Cari..." : "Cari nama perusahaan, email..."}
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              className="pl-9"
              onKeyDown={handleSearchKeyDown}
            />
          </div>
          <Button onClick={handleApply} className="w-full">
            <Filter className="h-4 w-4 mr-2" />
            Terapkan
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}