export const NavbarSkeleton = () => {
  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b shadow-sm">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-slate-200 rounded-xl animate-pulse" />
            <div className="h-5 w-24 bg-slate-200 rounded animate-pulse" />
          </div>
          <div className="hidden md:flex items-center gap-3">
            <div className="w-20 h-9 bg-slate-200 rounded-lg animate-pulse" />
            <div className="w-20 h-9 bg-slate-200 rounded-lg animate-pulse" />
          </div>
          <div className="md:hidden w-8 h-8 bg-slate-200 rounded-lg animate-pulse" />
        </div>
      </div>
    </header>
  );
};