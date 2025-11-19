# WooCommerce Product Filter - Coding Challenge

A React Native Expo app showcasing WooCommerce product filtering with a production-quality architecture.

## 📱 What's Already Built

This app is a **working product browser** connected to a live WooCommerce store. The following features are fully implemented:

### ✅ Complete Features

- **Product Listing** - Infinite scroll with 20 products per page
- **Pull-to-Refresh** - Swipe down to reload products
- **Search** - Debounced search (300ms) for product names/descriptions
- **Category Filter** - Nested category dropdown with parent/child relationships
- **Filter Persistence** - Filters saved to AsyncStorage across app restarts
- **React Query** - Data fetching with caching and automatic refetching
- **Zustand State** - Global filter state management
- **TypeScript** - Full type safety with Zod schema validation
- **Production API** - Connected to real WooCommerce Store API

### 🎨 UI Components

- `ProductList` - FlatList with infinite scroll and pull-to-refresh
- `ProductCard` - Product display with image, price, sale badge, stock status
- `SearchBar` - Text input with debounce and clear button
- `CategoryPicker` - Expandable tree view for hierarchical categories
- `FilterModal` - Modal with filter controls and active filter badge

### 🏗️ Architecture

```
api/
├── client.ts          # Axios instance for WooCommerce API
├── types.ts           # TypeScript types and Zod schemas
├── products.ts        # useProducts() React Query hook
└── categories.ts      # useCategories() React Query hook

store/
└── filters.ts         # Zustand filter store with AsyncStorage persistence

components/
├── products/
│   ├── ProductList.tsx
│   └── ProductCard.tsx
└── filters/
    ├── FilterModal.tsx
    ├── SearchBar.tsx
    └── CategoryPicker.tsx
```

---

## 🎯 Your Task

Your job is to **extend the existing filter system** by adding 3-4 new filter controls to the `FilterModal`.

### Required Filters

1. **Price Range Filter** (min/max)
2. **On Sale Toggle**
3. **Sort Dropdown** (price, date, title with asc/desc)

### Bonus Filter

4. **Stock Status Multi-select** (in stock, out of stock, backorder)

---

## 📋 Implementation Checklist

For each filter you implement:

- [ ] Add state fields to `store/filters.ts` (`FilterState` interface)
- [ ] Add action methods to `store/filters.ts` (`FilterActions` interface)
- [ ] Create UI component in `components/filters/FilterModal.tsx`
- [ ] Update `useActiveFilterCount()` to include new filters
- [ ] Update `ProductList.tsx` to pass new filters to `useProducts()`
- [ ] Test that filtering works correctly
- [ ] Verify filters persist across app restarts

---

## 🛠️ Setup Instructions

### Prerequisites

- Node.js 18+
- npm or yarn
- Expo Go app on your device (or iOS Simulator / Android Emulator)

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android
```

---

## 📚 Reference Documentation

### WooCommerce Store API

The app uses the **WooCommerce Store REST API v1** (guest-accessible endpoints):

- **Base URL:** `https://www.mojaapoteka-webshop.net/wp-json/wc/store`
- **Docs:** https://github.com/woocommerce/woocommerce/tree/trunk/plugins/woocommerce/src/StoreApi

### Available Query Parameters

See `ProductsQueryParams` in `api/types.ts`:

```typescript
{
  page?: number;
  per_page?: number;
  search?: string;
  category?: number;
  on_sale?: boolean;
  min_price?: string;
  max_price?: string;
  orderby?: 'date' | 'price' | 'title' | 'popularity' | 'rating';
  order?: 'asc' | 'desc';
  stock_status?: ('instock' | 'outofstock' | 'onbackorder')[];
}
```

### How Filtering Currently Works

1. User interacts with filter UI in `FilterModal`
2. Filter component calls Zustand action (e.g., `setSearch('vitamin')`)
3. Filter store updates and persists to AsyncStorage
4. `ProductList` component reads from filter store
5. `useProducts()` hook receives updated params
6. React Query refetches data automatically
7. Product list updates with filtered results

**Example: Adding a toggle**

```tsx
// 1. Add to store/filters.ts
interface FilterState {
  onSale: boolean; // Add this
}

interface FilterActions {
  setOnSale: (value: boolean) => void; // Add this
}

// 2. In the store creator
export const useFilterStore = create<FilterStore>()(
  persist(
    (set) => ({
      onSale: false, // Initial state
      setOnSale: (onSale) => set({ onSale }), // Action
      // ...
    }),
    // ...
  )
);

// 3. Update active filter count
export function useActiveFilterCount(): number {
  const { search, category, onSale } = useFilterStore();
  let count = 0;
  if (search) count++;
  if (category) count++;
  if (onSale) count++; // Add this
  return count;
}

// 4. Add UI in FilterModal.tsx
import { Switch } from 'react-native';

const { onSale, setOnSale } = useFilterStore();

<View style={styles.row}>
  <Text style={styles.label}>On Sale Only</Text>
  <Switch value={onSale} onValueChange={setOnSale} />
</View>

// 5. Update ProductList.tsx queryParams
const queryParams = {
  ...(search && { search }),
  ...(category && { category }),
  ...(onSale && { on_sale: true }), // Add this
};
```

---

## ✅ Success Criteria

Your implementation will be evaluated on:

1. **Functionality** - All filters work correctly and update the product list
2. **Code Quality** - Clean, readable code following existing patterns
3. **TypeScript** - Proper typing with no `any` or type errors
4. **State Management** - Correct use of Zustand store
5. **UI/UX** - Intuitive filter controls with good visual feedback
6. **Persistence** - Filters save and restore correctly
7. **Performance** - No unnecessary re-renders or API calls

### Bonus Points

- Active filter chips/badges showing applied filters
- Clear individual filter buttons
- "Apply" button vs live filtering
- Smooth animations
- Accessibility considerations
- Error handling

---

## 🚀 Getting Started Tips

1. **Start small** - Implement one filter at a time
2. **Follow patterns** - Look at how `SearchBar` and `CategoryPicker` work
3. **Test frequently** - Check each filter works before moving to the next
4. **Use TypeScript** - Let the compiler guide you
5. **Check persistence** - Close and reopen the app to verify filters persist
6. **Read the TODOs** - Detailed instructions are in `FilterModal.tsx`

---

## 📞 Questions?

If you have questions about:

- **API behavior** - Check WooCommerce docs or test endpoints in browser/Postman
- **React Query** - See existing usage in `api/products.ts`
- **Zustand** - See `store/filters.ts` for patterns
- **UI components** - Check existing components for styling patterns

Good luck! 🎉
