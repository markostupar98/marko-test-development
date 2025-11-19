# Coding Challenge - WooCommerce Product Filters

## Overview

You're working with a production-quality React Native app that displays products from a WooCommerce store. The app already has:

- ✅ Product listing with infinite scroll
- ✅ Pull-to-refresh
- ✅ Search (with debounce)
- ✅ Category filtering (nested dropdown)
- ✅ Filter persistence (AsyncStorage)

**Your task:** Add 3-4 more filter controls to make the product search more powerful.

---

## Required Tasks

### 1. Price Range Filter

Add min/max price inputs to filter products by price.

**Acceptance Criteria:**
- Two text inputs (or a slider) for minimum and maximum price
- Only shows products within the price range
- Clears when "Clear All" is pressed
- Persists across app restarts

**Files to modify:**
- `store/filters.ts` - Add `minPrice`, `maxPrice` state
- `components/filters/FilterModal.tsx` - Add UI component
- `components/products/ProductList.tsx` - Pass to API

---

### 2. On Sale Toggle

Add a switch/toggle to show only products that are on sale.

**Acceptance Criteria:**
- Switch or checkbox control
- When enabled, only shows products with `on_sale: true`
- Clear visual indicator of state
- Included in active filter count

**Files to modify:**
- `store/filters.ts` - Add `onSale` boolean
- `components/filters/FilterModal.tsx` - Add Switch component
- `components/products/ProductList.tsx` - Pass to API

---

### 3. Sort Dropdown

Add a dropdown/picker to sort products by price, date, or name.

**Acceptance Criteria:**
- Options for:
  - Price: Low to High
  - Price: High to Low
  - Newest First
  - Name: A-Z
- Updates product list when changed
- Shows current sort selection

**Files to modify:**
- `store/filters.ts` - Add `orderBy`, `order` state
- `components/filters/FilterModal.tsx` - Add picker/dropdown
- `components/products/ProductList.tsx` - Pass to API

---

### 4. Stock Status Filter (BONUS)

Add multi-select checkboxes for stock status.

**Acceptance Criteria:**
- Checkboxes for: In Stock, Out of Stock, On Backorder
- Multiple selections allowed
- Updates product list correctly

**Files to modify:**
- `store/filters.ts` - Add `stockStatus` array
- `components/filters/FilterModal.tsx` - Add checkboxes
- `components/products/ProductList.tsx` - Pass to API

---

## Step-by-Step Guide

For each filter:

### Step 1: Update the Store (`store/filters.ts`)

```typescript
// Add to FilterState interface
interface FilterState {
  // ... existing fields
  minPrice: string;
  maxPrice: string;
  onSale: boolean;
  orderBy?: 'date' | 'price' | 'title';
  order: 'asc' | 'desc';
}

// Add to FilterActions interface
interface FilterActions {
  // ... existing actions
  setMinPrice: (price: string) => void;
  setMaxPrice: (price: string) => void;
  setOnSale: (value: boolean) => void;
  setSort: (orderBy: FilterState['orderBy'], order: FilterState['order']) => void;
}

// Add to initial state
const initialState: FilterState = {
  // ... existing
  minPrice: '',
  maxPrice: '',
  onSale: false,
  orderBy: undefined,
  order: 'asc',
};

// Add action implementations
export const useFilterStore = create<FilterStore>()(
  persist(
    (set) => ({
      ...initialState,
      // ... existing actions
      setMinPrice: (minPrice) => set({ minPrice }),
      setMaxPrice: (maxPrice) => set({ maxPrice }),
      setOnSale: (onSale) => set({ onSale }),
      setSort: (orderBy, order) => set({ orderBy, order }),
    }),
    // ...
  )
);

// Update useActiveFilterCount
export function useActiveFilterCount(): number {
  const { search, category, minPrice, maxPrice, onSale, orderBy } = useFilterStore();
  let count = 0;
  if (search) count++;
  if (category) count++;
  if (minPrice) count++;
  if (maxPrice) count++;
  if (onSale) count++;
  if (orderBy) count++;
  return count;
}
```

### Step 2: Add UI Component (`components/filters/FilterModal.tsx`)

See the TODO comments in the file for detailed instructions and example code.

### Step 3: Update Product List (`components/products/ProductList.tsx`)

```typescript
const { search, category, minPrice, maxPrice, onSale, orderBy, order } = useFilterStore();

const queryParams: Omit<ProductsQueryParams, 'page'> = {
  ...(search && { search }),
  ...(category && { category }),
  ...(minPrice && { min_price: minPrice }),
  ...(maxPrice && { max_price: maxPrice }),
  ...(onSale && { on_sale: true }),
  ...(orderBy && { orderby: orderBy, order }),
};
```

---

## Testing Checklist

Before submitting, verify:

- [ ] Each filter updates the product list correctly
- [ ] Active filter count badge shows correct number
- [ ] "Clear All" button clears all filters
- [ ] Filters persist when closing/reopening app
- [ ] No TypeScript errors (`npx tsc --noEmit`)
- [ ] App runs without errors
- [ ] UI is clean and intuitive

---

## Available API Parameters

The WooCommerce API supports these query parameters (see `api/types.ts`):

```typescript
{
  search: string;              // Full-text search
  category: number;            // Category ID
  on_sale: boolean;            // Only sale items
  min_price: string;           // Minimum price
  max_price: string;           // Maximum price
  orderby: 'date' | 'price' | 'title' | 'popularity' | 'rating';
  order: 'asc' | 'desc';
  stock_status: ('instock' | 'outofstock' | 'onbackorder')[];
}
```

---

## Tips

1. **Follow existing patterns** - Look at `SearchBar.tsx` and `CategoryPicker.tsx`
2. **One filter at a time** - Get each working before moving to the next
3. **Use TypeScript** - Let the compiler help you
4. **Test persistence** - Close and reopen the app
5. **Check the console** - API responses are logged

---

## Time Estimate

- Price Range: ~30 minutes
- On Sale Toggle: ~20 minutes
- Sort Dropdown: ~30 minutes
- Stock Status (Bonus): ~40 minutes

**Total: 2-3 hours**

Good luck! 🚀
