// store/lowonganStore.ts
import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

interface Lowongan {
  id: string;
  judul: string;
  tipe_pekerjaan: string;
  lokasi: string;
  gaji_minimal?: number;
  gaji_maksimal?: number;
  dibuat_pada: string;
  perusahaan?: {
    id: string;
    nama: string;
    logo?: string;
  };
}

interface FilterState {
  search: string;
  tipePekerjaan: string;
  lokasi: string;
  page: number;
  limit: number;
}

interface LowonganState {
  // Data
  lowongan: Lowongan[];
  total: number;
  loading: boolean;
  loadingMore: boolean;
  
  // Filters
  filters: FilterState;
  
  // Actions
  setLowongan: (data: Lowongan[]) => void;
  setTotal: (total: number) => void;
  setLoading: (loading: boolean) => void;
  setLoadingMore: (loading: boolean) => void;
  
  // Filter actions
  setSearch: (search: string) => void;
  setTipePekerjaan: (tipe: string) => void;
  setLokasi: (lokasi: string) => void;
  setPage: (page: number) => void;
  resetFilters: () => void;
  
  // Fetch actions
  fetchLowongan: () => Promise<void>;
  fetchMoreLowongan: () => Promise<void>;
}

const initialState: Pick<LowonganState, 'lowongan' | 'total' | 'loading' | 'loadingMore' | 'filters'> = {
  lowongan: [],
  total: 0,
  loading: false,
  loadingMore: false,
  filters: {
    search: '',
    tipePekerjaan: '',
    lokasi: '',
    page: 1,
    limit: 10,
  },
};

export const useLowonganStore = create<LowonganState>()(
  devtools(
    persist(
      (set, get) => ({
        ...initialState,

        setLowongan: (data) => set({ lowongan: data }),
        setTotal: (total) => set({ total }),
        setLoading: (loading) => set({ loading }),
        setLoadingMore: (loadingMore) => set({ loadingMore }),

        setSearch: (search) => {
          set((state) => ({
            filters: { ...state.filters, search, page: 1 },
            lowongan: [], // Reset data saat search berubah
          }));
          get().fetchLowongan();
        },

        setTipePekerjaan: (tipePekerjaan) => {
          set((state) => ({
            filters: { ...state.filters, tipePekerjaan, page: 1 },
            lowongan: [],
          }));
          get().fetchLowongan();
        },

        setLokasi: (lokasi) => {
          set((state) => ({
            filters: { ...state.filters, lokasi, page: 1 },
            lowongan: [],
          }));
          get().fetchLowongan();
        },

        setPage: (page) => {
          set((state) => ({
            filters: { ...state.filters, page },
          }));
          get().fetchLowongan();
        },

        resetFilters: () => {
          set({
            filters: {
              search: '',
              tipePekerjaan: '',
              lokasi: '',
              page: 1,
              limit: 10,
            },
            lowongan: [],
            total: 0,
          });
          get().fetchLowongan();
        },

        fetchLowongan: async () => {
          const { filters } = get();
          set({ loading: true });
          
          try {
            const params = new URLSearchParams();
            params.set('page', filters.page.toString());
            params.set('limit', filters.limit.toString());
            if (filters.search) params.set('search', filters.search);
            if (filters.tipePekerjaan) params.set('tipe_pekerjaan', filters.tipePekerjaan);
            if (filters.lokasi) params.set('lokasi', filters.lokasi);
            
            const res = await fetch(`/api/lowongan?${params}`);
            const json = await res.json();
            
            if (json.success) {
              set({
                lowongan: json.data || [],
                total: json.pagination?.total || 0,
              });
            }
          } catch (error) {
            console.error('Fetch error:', error);
          } finally {
            set({ loading: false });
          }
        },

        fetchMoreLowongan: async () => {
          const { filters, lowongan, total } = get();
          const nextPage = filters.page + 1;
          const nextOffset = nextPage * filters.limit;
          
          if (nextOffset >= total) return;
          
          set({ loadingMore: true });
          
          try {
            const params = new URLSearchParams();
            params.set('page', nextPage.toString());
            params.set('limit', filters.limit.toString());
            if (filters.search) params.set('search', filters.search);
            if (filters.tipePekerjaan) params.set('tipe_pekerjaan', filters.tipePekerjaan);
            if (filters.lokasi) params.set('lokasi', filters.lokasi);
            
            const res = await fetch(`/api/lowongan?${params}`);
            const json = await res.json();
            
            if (json.success) {
              set({
                lowongan: [...lowongan, ...(json.data || [])],
                filters: { ...filters, page: nextPage },
              });
            }
          } catch (error) {
            console.error('Fetch more error:', error);
          } finally {
            set({ loadingMore: false });
          }
        },
      }),
      {
        name: 'lowongan-storage',
        partialize: (state) => ({
          filters: state.filters,
        }),
      }
    ),
    { name: 'LowonganStore' }
  )
);