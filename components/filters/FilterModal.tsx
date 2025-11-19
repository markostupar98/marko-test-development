import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  Pressable,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { useFilterStore, useActiveFilterCount } from '../../store/filters';
import { SearchBar } from './SearchBar';
import { CategoryPicker } from './CategoryPicker';
import { Ionicons } from '@expo/vector-icons';

interface FilterModalProps {
  visible: boolean;
  onClose: () => void;
}

/**
 * Filter modal with all available filters
 *
 * ✅ IMPLEMENTED:
 * - Search bar (with debounce)
 * - Category picker (nested dropdown)
 * - Clear all filters
 *
 * 🎯 TODO: Add the following filter controls:
 * 1. Price Range Filter (min/max)
 * 2. On Sale Toggle
 * 3. Sort Dropdown (orderBy + order)
 * 4. [BONUS] Stock Status Multi-select
 *
 * Each filter should:
 * - Read from useFilterStore()
 * - Update store when changed
 * - Follow existing patterns (see SearchBar & CategoryPicker)
 */
export function FilterModal({ visible, onClose }: FilterModalProps) {
  const { clearFilters } = useFilterStore();
  const activeFilterCount = useActiveFilterCount();

  const handleClearAll = () => {
    clearFilters();
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <SafeAreaView style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Filters</Text>
          {activeFilterCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{activeFilterCount}</Text>
            </View>
          )}
          <Pressable onPress={onClose} style={styles.closeButton}>
            <Ionicons name="close" size={24} color="#2d3748" />
          </Pressable>
        </View>

        {/* Filter Controls */}
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Search */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Search</Text>
            <SearchBar />
          </View>

          {/* Category */}
          <View style={styles.section}>
            <CategoryPicker />
          </View>

          {/* ================================================================= */}
          {/* TODO: Add Price Range Filter                                     */}
          {/* ================================================================= */}
          {/*
            Instructions:
            1. Add minPrice and maxPrice to store/filters.ts (FilterState)
            2. Add setMinPrice and setMaxPrice actions
            3. Create a component with two TextInput fields or a Slider
            4. Read minPrice/maxPrice from useFilterStore()
            5. Call setMinPrice/setMaxPrice when values change
            6. Update ProductList.tsx queryParams to include min_price/max_price

            Example:
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Price Range</Text>
              <View style={styles.priceContainer}>
                <TextInput
                  placeholder="Min"
                  keyboardType="numeric"
                  value={minPrice}
                  onChangeText={setMinPrice}
                />
                <TextInput
                  placeholder="Max"
                  keyboardType="numeric"
                  value={maxPrice}
                  onChangeText={setMaxPrice}
                />
              </View>
            </View>
          */}

          {/* ================================================================= */}
          {/* TODO: Add On Sale Toggle                                         */}
          {/* ================================================================= */}
          {/*
            Instructions:
            1. Add onSale: boolean to store/filters.ts (FilterState)
            2. Add setOnSale action
            3. Use a Switch component
            4. Read onSale from useFilterStore()
            5. Call setOnSale when toggled
            6. Update ProductList.tsx queryParams to include on_sale

            Example:
            <View style={styles.section}>
              <View style={styles.row}>
                <Text style={styles.sectionTitle}>On Sale Only</Text>
                <Switch
                  value={onSale}
                  onValueChange={setOnSale}
                />
              </View>
            </View>
          */}

          {/* ================================================================= */}
          {/* TODO: Add Sort Dropdown                                          */}
          {/* ================================================================= */}
          {/*
            Instructions:
            1. Add orderBy and order to store/filters.ts
               orderBy: 'date' | 'price' | 'title' | 'popularity' | undefined
               order: 'asc' | 'desc'
            2. Add setSort action (or separate actions for each)
            3. Create a picker/dropdown with options:
               - Price: Low to High (price, asc)
               - Price: High to Low (price, desc)
               - Newest First (date, desc)
               - Name: A-Z (title, asc)
            4. Read orderBy/order from useFilterStore()
            5. Call setSort when selection changes
            6. Update ProductList.tsx queryParams to include orderby/order

            You can use a custom Picker or Pressable buttons for selection.
          */}

          {/* ================================================================= */}
          {/* BONUS TODO: Add Stock Status Filter                              */}
          {/* ================================================================= */}
          {/*
            Instructions:
            1. Add stockStatus: ('instock' | 'outofstock' | 'onbackorder')[]
            2. Add setStockStatus action
            3. Create checkboxes or chips for each option (multi-select)
            4. Read stockStatus from useFilterStore()
            5. Call setStockStatus with updated array
            6. Update ProductList.tsx queryParams to include stock_status

            This is a bonus - only implement if you have time!
          */}
        </ScrollView>

        {/* Footer */}
        <View style={styles.footer}>
          <Pressable
            style={styles.clearButton}
            onPress={handleClearAll}
            disabled={activeFilterCount === 0}
          >
            <Text
              style={[
                styles.clearButtonText,
                activeFilterCount === 0 && styles.clearButtonTextDisabled,
              ]}
            >
              Clear All ({activeFilterCount})
            </Text>
          </Pressable>

          <Pressable style={styles.applyButton} onPress={onClose}>
            <Text style={styles.applyButtonText}>Apply Filters</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  title: {
    flex: 1,
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2d3748',
  },
  badge: {
    backgroundColor: '#4299e1',
    borderRadius: 12,
    minWidth: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    paddingHorizontal: 8,
  },
  badgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  closeButton: {
    padding: 4,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2d3748',
    marginBottom: 8,
  },
  footer: {
    flexDirection: 'row',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
    gap: 12,
  },
  clearButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    alignItems: 'center',
  },
  clearButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#e53e3e',
  },
  clearButtonTextDisabled: {
    color: '#cbd5e0',
  },
  applyButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: '#4299e1',
    alignItems: 'center',
  },
  applyButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  // TODO: Add styles for new filter components here
  // row: { flexDirection: 'row', ... },
  // priceContainer: { flexDirection: 'row', gap: 12, ... },
  // etc.
});
