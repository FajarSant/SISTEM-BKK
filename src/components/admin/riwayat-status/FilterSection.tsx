'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { Search, Filter, X, User, GraduationCap, Briefcase, School, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';

interface FilterSectionProps {
  search: string;
  status: string;
  onSearchChange: (value: string) => void;
  onFilterChange: (key: string, value: string) => void;
  onApply: () => void;
}

const statusOptions = [
  { value: '', label: 'Semua Status', icon: Users, color: 'gray' },
  { value: 'SEKOLAH', label: 'Sekolah', icon: School, color: 'blue' },
  { value: 'KULIAH', label: 'Kuliah', icon: GraduationCap, color: 'purple' },
  { value: 'BEKERJA', label: 'Bekerja', icon: Briefcase, color: 'emerald' },
  { value: 'MENGANGGUR', label: 'Menganggur', icon: User, color: 'rose' },
  { value: 'MAGANG', label: 'Magang', icon: Briefcase, color: 'amber' },
];

export function FilterSection({
  search,
  status,
  onSearchChange,
  onFilterChange,
  onApply,
}: FilterSectionProps) {
  const [localSearch, setLocalSearch] = useState(search);
  const [localStatus, setLocalStatus] = useState(status);
  const [isMobile, setIsMobile] = useState(false);
  const isInitialMount = useRef(true);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Update local state when props change (from parent)
  useEffect(() => {
    if (!isInitialMount.current) {
      setLocalSearch(search);
    }
  }, [search]);

  useEffect(() => {
    if (!isInitialMount.current) {
      setLocalStatus(status);
    }
  }, [status]);

  useEffect(() => {
    isInitialMount.current = false;
  }, []);

  // Handle apply filters - langsung kirim ke parent dan trigger refresh
  const handleApply = useCallback(() => {
    // Langsung kirim perubahan ke parent
    if (localSearch !== search) {
      onSearchChange(localSearch);
    }
    if (localStatus !== status) {
      onFilterChange('status', localStatus);
    }
    // Trigger refresh
    onApply();
  }, [localSearch, localStatus, search, status, onSearchChange, onFilterChange, onApply]);

  // Handle clear all filters
  const handleClearAll = useCallback(() => {
    setLocalSearch('');
    setLocalStatus('');
    onSearchChange('');
    onFilterChange('status', '');
    onApply();
  }, [onSearchChange, onFilterChange, onApply]);

  // Handle status change
  const handleStatusChange = useCallback((value: string | null) => {
    const newValue = value || '';
    setLocalStatus(newValue);
    // Optional: Auto apply setelah memilih status (opsional, bisa diaktifkan)
    // if (newValue !== status) {
    //   onFilterChange('status', newValue);
    //   onApply();
    // }
  }, []);

  // Handle search change
  const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setLocalSearch(newValue);
  }, []);

  // Handle enter key
  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleApply();
    }
  }, [handleApply]);

  const activeFiltersCount = [
    search && search.trim() !== '',
    status && status !== '',
  ].filter(Boolean).length;

  const getCurrentStatusLabel = () => {
    const option = statusOptions.find(opt => opt.value === localStatus);
    return option?.label || 'Semua Status';
  };

  return (
    <Card className="shadow-sm border-0">
      <CardHeader className="pb-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <Filter className="h-4 w-4 text-blue-500" />
              Filter Data
            </CardTitle>
            <CardDescription className="text-xs">
              Cari dan filter berdasarkan nama, NISN, email, atau status
            </CardDescription>
          </div>
          {activeFiltersCount > 0 && (
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={handleClearAll}
              className="text-muted-foreground hover:text-foreground"
            >
              <X className="h-3.5 w-3.5 mr-1" />
              Reset filter ({activeFiltersCount})
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
          {/* Search Input */}
          <div className="relative sm:col-span-7">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder={isMobile ? "Cari..." : "Cari berdasarkan nama, NISN, atau email..."}
              value={localSearch}
              onChange={handleSearchChange}
              onKeyDown={handleKeyDown}
              className="pl-9 h-10"
            />
          </div>
          
          {/* Status Filter */}
          <div className="sm:col-span-3">
            <Select value={localStatus} onValueChange={handleStatusChange}>
              <SelectTrigger className="h-10">
                <div className="flex items-center gap-2">
                  {localStatus && (
                    <div className="flex items-center gap-1">
                      {(() => {
                        const Icon = statusOptions.find(opt => opt.value === localStatus)?.icon;
                        return Icon && <Icon className="h-3.5 w-3.5" />;
                      })()}
                      <span className="text-sm">{getCurrentStatusLabel()}</span>
                    </div>
                  )}
                  {!localStatus && <SelectValue placeholder="Filter Status" />}
                </div>
              </SelectTrigger>
              <SelectContent>
                {statusOptions.map((option) => {
                  const Icon = option.icon;
                  return (
                    <SelectItem key={option.value} value={option.value}>
                      <div className="flex items-center gap-2">
                        <Icon className={`h-4 w-4 text-${option.color}-500`} />
                        <span>{option.label}</span>
                      </div>
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
          </div>
          
          {/* Apply Button */}
          <div className="sm:col-span-2">
            <Button 
              onClick={handleApply} 
              className="w-full h-10 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
            >
              <Filter className="h-4 w-4 mr-2" />
              Terapkan
            </Button>
          </div>
        </div>

        {/* Active Filters Display */}
        {activeFiltersCount > 0 && (
          <div className="flex flex-wrap gap-2 mt-4 pt-3 border-t">
            {search && search.trim() !== '' && (
              <Badge variant="secondary" className="gap-1.5 py-1.5">
                <Search className="h-3 w-3" />
                Pencarian: {search.length > 25 ? search.substring(0, 25) + '...' : search}
                <X 
                  className="h-3 w-3 ml-1 cursor-pointer hover:text-destructive transition-colors" 
                  onClick={() => {
                    setLocalSearch('');
                    onSearchChange('');
                    onApply();
                  }} 
                />
              </Badge>
            )}
            {status && status !== '' && (
              <Badge variant="secondary" className="gap-1.5 py-1.5">
                {(() => {
                  const Icon = statusOptions.find(opt => opt.value === status)?.icon;
                  return Icon && <Icon className="h-3 w-3" />;
                })()}
                Status: {statusOptions.find(opt => opt.value === status)?.label}
                <X 
                  className="h-3 w-3 ml-1 cursor-pointer hover:text-destructive transition-colors" 
                  onClick={() => {
                    setLocalStatus('');
                    onFilterChange('status', '');
                    onApply();
                  }} 
                />
              </Badge>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}