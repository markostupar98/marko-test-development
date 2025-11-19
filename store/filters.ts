import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Filter state for WooCommerce products
 *
 * This store manages all filter parameters and persists them to AsyncStorage.
 * When filters change, any component using useProducts() will automatically refetch.
 */
interface FilterState {
  // ============================================================================
  // IMPLEMENTED FILTERS (Working)
  // ============================================================================

  /** Search query for product name/description */
  search: string;

  /** Selected category ID */
  category: number | null;

  // ============================================================================
  // TODO: Add more filter fields here
  // ============================================================================
  // Example fields the candidate should add:
  //
  // minPrice: string;
  // maxPrice: string;
  // onSale: boolean;
  // orderBy: 'date' | 'price' | 'title' | 'popularity';
  // order: 'asc' | 'desc';
  // stockStatus: ('instock' | 'outofstock' | 'onbackorder')[];
}

interface FilterActions {
  /** Update search query */
  setSearch: (search: string) => void;

  /** Update selected category */
  setCategory: (category: number | null) => void;

  /** Clear all filters */
  clearFilters: () => void;

  // ============================================================================
  // TODO: Add action methods for new filters
  // ============================================================================
  // Example actions the candidate should add:
  //
  // setMinPrice: (price: string) => void;
  // setMaxPrice: (price: string) => void;
  // setOnSale: (onSale: boolean) => void;
  // setSort: (orderBy: FilterState['orderBy'], order: FilterState['order']) => void;
  // setStockStatus: (status: FilterState['stockStatus']) => void;
}

type FilterStore = FilterState & FilterActions;

const initialState: FilterState = {
  search: '',
  category: null,
};

export const useFilterStore = create<FilterStore>()(
  persist(
    (set) => ({
      ...initialState,

      setSearch: (search) => set({ search }),

      setCategory: (category) => set({ category }),

      clearFilters: () => set(initialState),
    }),
    {
      name: 'woo-filters',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

/**
 * Hook to get current filter count (for badge display)
 */
export function useActiveFilterCount(): number {
  const { search, category } = useFilterStore();

  let count = 0;
  if (search) count++;
  if (category) count++;

  // TODO: Add more filter checks here
  // if (minPrice) count++;
  // if (maxPrice) count++;
  // if (onSale) count++;
  // etc.

  return count;
}
