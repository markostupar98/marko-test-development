import { useInfiniteQuery } from '@tanstack/react-query';
import { wooClient } from './client';
import {
  Product,
  ProductSchema,
  ProductsQueryParams,
  ProductsResponse,
} from './types';
import { z } from 'zod';

/**
 * Fetch products from WooCommerce Store API
 */
async function fetchProducts(
  params: ProductsQueryParams = {}
): Promise<ProductsResponse> {
  const response = await wooClient.get('/products', { params });

  // Validate response data with Zod
  const products = z.array(ProductSchema).parse(response.data);

  // Extract pagination from headers
  const total = parseInt(response.headers['x-wp-total'] || '0', 10);
  const totalPages = parseInt(response.headers['x-wp-totalpages'] || '1', 10);
  const currentPage = params.page || 1;
  const perPage = params.per_page || 10;

  return {
    products,
    pagination: {
      total,
      totalPages,
      currentPage,
      perPage,
      hasNextPage: currentPage < totalPages,
    },
  };
}

/**
 * React Query hook for fetching products with infinite scroll
 *
 * Usage:
 * ```tsx
 * const { data, fetchNextPage, hasNextPage, isLoading } = useProducts({
 *   search: 'vitamin',
 *   category: 123,
 *   on_sale: true,
 * });
 * ```
 */
export function useProducts(params: Omit<ProductsQueryParams, 'page'> = {}) {
  return useInfiniteQuery({
    queryKey: ['products', params],
    queryFn: ({ pageParam = 1 }) =>
      fetchProducts({
        ...params,
        page: pageParam,
        per_page: 20,
      }),
    getNextPageParam: (lastPage) =>
      lastPage.pagination.hasNextPage
        ? lastPage.pagination.currentPage + 1
        : undefined,
    initialPageParam: 1,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}

/**
 * Get all products flattened from infinite query result
 */
export function getAllProducts(
  data: ReturnType<typeof useProducts>['data']
): Product[] {
  if (!data) return [];
  return data.pages.flatMap((page) => page.products);
}
