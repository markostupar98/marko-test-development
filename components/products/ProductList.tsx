import { FlashList } from '@shopify/flash-list';
import React from 'react';
import {
  ActivityIndicator,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { getAllProducts, useProducts } from '../../api/products';
import { ProductsQueryParams } from '../../api/types';
import { useFilterStore } from '../../store/filters';
import { ProductCard } from './ProductCard';

export function ProductList() {
  // Get filter state from Zustand store
  const { search, category } = useFilterStore();

  // Build query params from filters
  const queryParams: Omit<ProductsQueryParams, 'page'> = {
    ...(search && { search }),
    ...(category && { category }),
    // TODO: Add more filter params here as they're implemented
    // ...(minPrice && { min_price: minPrice }),
    // ...(maxPrice && { max_price: maxPrice }),
    // ...(onSale && { on_sale: true }),
    // ...(orderBy && { orderby: orderBy, order }),
  };

  // Fetch products with filters
  const {
    data,
    isLoading,
    isError,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    refetch,
    isRefetching,
  } = useProducts(queryParams);

  const products = getAllProducts(data);

  // Handle load more
  const handleLoadMore = () => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  };

  // Render loading state
  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#4299e1" />
        <Text style={styles.loadingText}>Loading products...</Text>
      </View>
    );
  }

  // Render error state
  if (isError) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>Failed to load products</Text>
        <Text style={styles.errorDetail}>
          {error instanceof Error ? error.message : 'Unknown error'}
        </Text>
      </View>
    );
  }

  // Render empty state
  if (products.length === 0) {
    return (
      <View style={styles.centered}>
        <Text style={styles.emptyText}>No products found</Text>
        {(search || category) && (
          <Text style={styles.emptyHint}>Try adjusting your filters</Text>
        )}
      </View>
    );
  }

  // Render footer (loading more indicator)
  const renderFooter = () => {
    if (!isFetchingNextPage) return null;

    return (
      <View style={styles.footer}>
        <ActivityIndicator size="small" color="#4299e1" />
        <Text style={styles.footerText}>Loading more...</Text>
      </View>
    );
  };

  return (
    <FlashList
      data={products}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => <ProductCard product={item} />}
      contentContainerStyle={styles.list}
      onEndReached={handleLoadMore}
      onEndReachedThreshold={0.5}
      ListFooterComponent={renderFooter}
      refreshControl={
        <RefreshControl
          refreshing={isRefetching}
          onRefresh={refetch}
          colors={['#4299e1']}
          tintColor="#4299e1"
        />
      }
      drawDistance={500}
      removeClippedSubviews={true}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    padding: 16,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#4a5568',
  },
  errorText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#e53e3e',
    marginBottom: 8,
  },
  errorDetail: {
    fontSize: 14,
    color: '#718096',
    textAlign: 'center',
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#4a5568',
    marginBottom: 8,
  },
  emptyHint: {
    fontSize: 14,
    color: '#718096',
  },
  footer: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  footerText: {
    marginTop: 8,
    fontSize: 14,
    color: '#718096',
  },
});
