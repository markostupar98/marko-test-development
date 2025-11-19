import { z } from 'zod';

// ============================================================================
// PRODUCT TYPES
// ============================================================================

export const ProductImageSchema = z.object({
  id: z.number(),
  src: z.string().url(),
  thumbnail: z.string().url(),
  name: z.string(),
  alt: z.string(),
});

export const ProductPricesSchema = z.object({
  currency_code: z.string(),
  currency_symbol: z.string(),
  price: z.string(),
  regular_price: z.string(),
  sale_price: z.string(),
});

export const ProductCategorySchema = z.object({
  id: z.number(),
  name: z.string(),
  slug: z.string(),
});

export const ProductSchema = z.object({
  id: z.number(),
  name: z.string(),
  slug: z.string(),
  permalink: z.string().url(),
  description: z.string(),
  short_description: z.string(),
  sku: z.string(),
  price_html: z.string(),
  prices: ProductPricesSchema,
  images: z.array(ProductImageSchema),
  categories: z.array(ProductCategorySchema),
  on_sale: z.boolean(),
  is_in_stock: z.boolean(),
  average_rating: z.string(),
  review_count: z.number(),
});

export type Product = z.infer<typeof ProductSchema>;
export type ProductImage = z.infer<typeof ProductImageSchema>;
export type ProductCategory = z.infer<typeof ProductCategorySchema>;

// ============================================================================
// CATEGORY TYPES
// ============================================================================

export const CategorySchema = z.object({
  id: z.number(),
  name: z.string(),
  slug: z.string(),
  parent: z.number(),
  description: z.string(),
  count: z.number(),
  image: ProductImageSchema.nullable(),
});

export type Category = z.infer<typeof CategorySchema>;

// Processed category with subcategories (for nested dropdown)
export type ProcessedCategory = Category & {
  subCategories: ProcessedCategory[];
};

// ============================================================================
// API QUERY PARAMS
// ============================================================================

export interface ProductsQueryParams {
  page?: number;
  per_page?: number;
  search?: string;
  category?: number;
  on_sale?: boolean;
  min_price?: string;
  max_price?: string;
  orderby?: 'date' | 'id' | 'title' | 'slug' | 'price' | 'popularity' | 'rating';
  order?: 'asc' | 'desc';
  stock_status?: ('instock' | 'outofstock' | 'onbackorder')[];
}

// ============================================================================
// API RESPONSE TYPES
// ============================================================================

export interface PaginationMeta {
  total: number;
  totalPages: number;
  currentPage: number;
  perPage: number;
  hasNextPage: boolean;
}

export interface ProductsResponse {
  products: Product[];
  pagination: PaginationMeta;
}
