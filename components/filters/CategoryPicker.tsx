import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import { useCategories, findCategoryById } from '../../api/categories';
import { useFilterStore } from '../../store/filters';
import { ProcessedCategory } from '../../api/types';
import { Ionicons } from '@expo/vector-icons';

/**
 * Nested category picker with expandable tree structure
 *
 * Features:
 * - Hierarchical category display (parent/child)
 * - Expandable/collapsible subcategories
 * - Shows selected category
 * - Product count for each category
 */
export function CategoryPicker() {
  const { category: selectedCategoryId, setCategory } = useFilterStore();
  const { processedCategories, isLoading } = useCategories();
  const [expandedCategories, setExpandedCategories] = useState<Set<number>>(
    new Set()
  );

  const toggleCategory = (categoryId: number) => {
    setExpandedCategories((prev) => {
      const next = new Set(prev);
      if (next.has(categoryId)) {
        next.delete(categoryId);
      } else {
        next.add(categoryId);
      }
      return next;
    });
  };

  const handleSelectCategory = (categoryId: number | null) => {
    setCategory(categoryId);
  };

  if (isLoading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="small" color="#4299e1" />
        <Text style={styles.loadingText}>Loading categories...</Text>
      </View>
    );
  }

  // Get selected category name for display
  const selectedCategory = selectedCategoryId
    ? findCategoryById(processedCategories, selectedCategoryId)
    : null;

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Category</Text>

      {/* Selected category display */}
      {selectedCategory && (
        <View style={styles.selectedContainer}>
          <Text style={styles.selectedText}>{selectedCategory.name}</Text>
          <Pressable onPress={() => handleSelectCategory(null)}>
            <Ionicons name="close-circle" size={20} color="#718096" />
          </Pressable>
        </View>
      )}

      {/* Category tree */}
      <ScrollView style={styles.tree} nestedScrollEnabled>
        {/* "All Categories" option */}
        <Pressable
          style={[
            styles.categoryItem,
            !selectedCategoryId && styles.categoryItemSelected,
          ]}
          onPress={() => handleSelectCategory(null)}
        >
          <Text
            style={[
              styles.categoryText,
              !selectedCategoryId && styles.categoryTextSelected,
            ]}
          >
            All Categories
          </Text>
        </Pressable>

        {/* Render category tree */}
        {processedCategories.map((category) => (
          <CategoryTreeItem
            key={category.id}
            category={category}
            level={0}
            selectedId={selectedCategoryId}
            expandedIds={expandedCategories}
            onToggle={toggleCategory}
            onSelect={handleSelectCategory}
          />
        ))}
      </ScrollView>
    </View>
  );
}

/**
 * Recursive category tree item
 */
interface CategoryTreeItemProps {
  category: ProcessedCategory;
  level: number;
  selectedId: number | null;
  expandedIds: Set<number>;
  onToggle: (id: number) => void;
  onSelect: (id: number) => void;
}

function CategoryTreeItem({
  category,
  level,
  selectedId,
  expandedIds,
  onToggle,
  onSelect,
}: CategoryTreeItemProps) {
  const hasChildren = category.subCategories.length > 0;
  const isExpanded = expandedIds.has(category.id);
  const isSelected = selectedId === category.id;

  return (
    <>
      <Pressable
        style={[
          styles.categoryItem,
          isSelected && styles.categoryItemSelected,
          { paddingLeft: 16 + level * 20 },
        ]}
        onPress={() => onSelect(category.id)}
      >
        {/* Expand/collapse icon */}
        {hasChildren && (
          <Pressable
            style={styles.expandIcon}
            onPress={() => onToggle(category.id)}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Ionicons
              name={isExpanded ? 'chevron-down' : 'chevron-forward'}
              size={16}
              color="#718096"
            />
          </Pressable>
        )}

        {/* Category name */}
        <Text
          style={[
            styles.categoryText,
            isSelected && styles.categoryTextSelected,
            !hasChildren && styles.categoryTextIndent,
          ]}
        >
          {category.name}
        </Text>

        {/* Product count */}
        <Text style={styles.categoryCount}>({category.count})</Text>
      </Pressable>

      {/* Subcategories (if expanded) */}
      {hasChildren && isExpanded && (
        <>
          {category.subCategories.map((subCategory) => (
            <CategoryTreeItem
              key={subCategory.id}
              category={subCategory}
              level={level + 1}
              selectedId={selectedId}
              expandedIds={expandedIds}
              onToggle={onToggle}
              onSelect={onSelect}
            />
          ))}
        </>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2d3748',
    marginBottom: 8,
  },
  loading: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  loadingText: {
    marginLeft: 8,
    fontSize: 14,
    color: '#718096',
  },
  selectedContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#4299e1',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
    marginBottom: 8,
  },
  selectedText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
  },
  tree: {
    maxHeight: 300,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  categoryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingRight: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f7fafc',
  },
  categoryItemSelected: {
    backgroundColor: '#ebf8ff',
  },
  expandIcon: {
    marginRight: 8,
  },
  categoryText: {
    flex: 1,
    fontSize: 14,
    color: '#4a5568',
  },
  categoryTextSelected: {
    fontWeight: '600',
    color: '#2c5282',
  },
  categoryTextIndent: {
    marginLeft: 24, // Indent for categories without children
  },
  categoryCount: {
    fontSize: 12,
    color: '#a0aec0',
    marginLeft: 8,
  },
});
