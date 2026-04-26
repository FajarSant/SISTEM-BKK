// components/Navbar/NavbarSkeleton.tsx
export function NavbarSkeleton() {
  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b shadow-sm">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo skeleton */}
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-gray-200 rounded-xl animate-pulse" />
            <div className="flex flex-col gap-1">
              <div className="w-20 h-5 bg-gray-200 rounded animate-pulse" />
              <div className="w-24 h-2 bg-gray-200 rounded animate-pulse hidden sm:block" />
            </div>
          </div>

          {/* Desktop nav skeleton */}
          <div className="hidden md:flex items-center gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="w-16 h-5 bg-gray-200 rounded animate-pulse" />
            ))}
          </div>

          {/* Right section skeleton */}
          <div className="hidden md:flex items-center gap-3">
            <div className="w-20 h-9 bg-gray-200 rounded-lg animate-pulse" />
          </div>

          {/* Mobile menu skeleton */}
          <div className="md:hidden w-8 h-8 bg-gray-200 rounded animate-pulse" />
        </div>
      </div>
    </header>
  );
}