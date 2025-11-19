import React, { useState } from 'react';
import { View, StyleSheet, Pressable, Text } from 'react-native';
import { ProductList } from '../../components/products/ProductList';
import { FilterModal } from '../../components/filters/FilterModal';
import { useActiveFilterCount } from '../../store/filters';
import { Ionicons } from '@expo/vector-icons';

/**
 * Main products screen with filtering
 *
 * Features:
 * - Product list with infinite scroll
 * - Pull-to-refresh
 * - Filter modal
 * - Active filter badge
 */
export default function ProductsScreen() {
  const [filterModalVisible, setFilterModalVisible] = useState(false);
  const activeFilterCount = useActiveFilterCount();

  return (
    <View style={styles.container}>
      <ProductList />

      {/* Filter Button (Floating Action Button) */}
      <Pressable
        style={styles.fab}
        onPress={() => setFilterModalVisible(true)}
      >
        <Ionicons name="options" size={24} color="#fff" />
        {activeFilterCount > 0 && (
          <View style={styles.fabBadge}>
            <Text style={styles.fabBadgeText}>{activeFilterCount}</Text>
          </View>
        )}
      </Pressable>

      {/* Filter Modal */}
      <FilterModal
        visible={filterModalVisible}
        onClose={() => setFilterModalVisible(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7fafc',
  },
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 16,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#4299e1',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  fabBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: '#e53e3e',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
    borderWidth: 2,
    borderColor: '#fff',
  },
  fabBadgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
});
