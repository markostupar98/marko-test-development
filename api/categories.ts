import { useQuery } from '@tanstack/react-query';
import { wooClient } from './client';
import { Category, CategorySchema, ProcessedCategory } from './types';
import { z } from 'zod';

/**
 * Fetch all categories from WooCommerce Store API
 */
async function fetchCategories(): Promise<Category[]> {
  const response = await wooClient.get('/products/categories', {
    params: {
      per_page: 100, // Get all categories
    },
  });

  return z.array(CategorySchema).parse(response.data);
}

/**
 * Process flat category list into hierarchical tree structure
 */
export function processCategories(categories: Category[]): ProcessedCategory[] {
  const categoryMap = new Map<number, ProcessedCategory>();

  // First pass: create all nodes
  categories.forEach((cat) => {
    categoryMap.set(cat.id, { ...cat, subCategories: [] });
  });

  // Second pass: build tree
  const rootCategories: ProcessedCategory[] = [];

  categories.forEach((cat) => {
    const processedCat = categoryMap.get(cat.id)!;

    if (cat.parent === 0) {
      // Root category
      rootCategories.push(processedCat);
    } else {
      // Child category - add to parent
      const parent = categoryMap.get(cat.parent);
      if (parent) {
        parent.subCategories.push(processedCat);
      } else {
        // Parent not found, treat as root
        rootCategories.push(processedCat);
      }
    }
  });

  return rootCategories;
}

/**
 * React Query hook for fetching categories
 *
 * Returns both flat and processed (hierarchical) categories
 */
export function useCategories() {
  const query = useQuery({
    queryKey: ['categories'],
    queryFn: fetchCategories,
    staleTime: 1000 * 60 * 60, // 1 hour - categories don't change often
  });

  const processedCategories = query.data
    ? processCategories(query.data)
    : [];

  return {
    ...query,
    categories: query.data || [],
    processedCategories,
  };
}

/**
 * Find category by ID in hierarchical tree
 */
export function findCategoryById(
  categories: ProcessedCategory[],
  id: number
): ProcessedCategory | null {
  for (const cat of categories) {
    if (cat.id === id) return cat;

    const found = findCategoryById(cat.subCategories, id);
    if (found) return found;
  }
  return null;
}
