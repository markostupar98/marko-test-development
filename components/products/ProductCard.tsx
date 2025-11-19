import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { Product } from '../../api/types';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const image = product.images[0];
  const price = parseFloat(product.prices.price);
  const regularPrice = parseFloat(product.prices.regular_price);
  const isOnSale = product.on_sale && price < regularPrice;

  return (
    <Pressable style={styles.card}>
      {/* Product Image */}
      {image && (
        <Image
          source={image.thumbnail}
          placeholder={image.alt || undefined}
          contentFit="cover"
          transition={200}
          style={styles.image}
          cachePolicy="memory-disk"
        />
      )}

      {/* On Sale Badge */}
      {isOnSale && (
        <View style={styles.saleBadge}>
          <Text style={styles.saleBadgeText}>SALE</Text>
        </View>
      )}

      {/* Product Info */}
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>

        {/* Price */}
        <View style={styles.priceContainer}>
          {isOnSale && (
            <Text style={styles.regularPrice}>
              {product.prices.currency_symbol}
              {regularPrice.toFixed(2)}
            </Text>
          )}
          <Text style={[styles.price, isOnSale && styles.salePrice]}>
            {product.prices.currency_symbol}
            {price.toFixed(2)}
          </Text>
        </View>

        {/* Stock Status */}
        {!product.is_in_stock && (
          <Text style={styles.outOfStock}>Out of Stock</Text>
        )}

        {/* SKU */}
        {product.sku && <Text style={styles.sku}>SKU: {product.sku}</Text>}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    marginBottom: 16,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  image: {
    width: '100%',
    height: 200,
    backgroundColor: '#f5f5f5',
  },
  saleBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#e53e3e',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  saleBadgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  info: {
    padding: 12,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a202c',
    marginBottom: 8,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  price: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2d3748',
  },
  salePrice: {
    color: '#e53e3e',
  },
  regularPrice: {
    fontSize: 14,
    color: '#718096',
    textDecorationLine: 'line-through',
  },
  outOfStock: {
    fontSize: 12,
    color: '#e53e3e',
    fontWeight: '600',
    marginTop: 4,
  },
  sku: {
    fontSize: 12,
    color: '#718096',
    marginTop: 4,
  },
});
