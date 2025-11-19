import React, { useState, useEffect } from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { useFilterStore } from '../../store/filters';
import { useDebounce } from '../../lib/hooks';
import { Ionicons } from '@expo/vector-icons';

/**
 * Search bar with debounced filtering
 *
 * Updates the filter store after 300ms of inactivity to prevent
 * excessive API calls while typing.
 */
export function SearchBar() {
  const { search: storeSearch, setSearch } = useFilterStore();
  const [localSearch, setLocalSearch] = useState(storeSearch);

  // Debounce the search input by 300ms
  const debouncedSearch = useDebounce(localSearch, 300);

  // Update store when debounced value changes
  useEffect(() => {
    setSearch(debouncedSearch);
  }, [debouncedSearch, setSearch]);

  // Sync with store (in case it's cleared externally)
  useEffect(() => {
    if (storeSearch === '' && localSearch !== '') {
      setLocalSearch('');
    }
  }, [storeSearch]);

  return (
    <View style={styles.container}>
      <Ionicons name="search" size={20} color="#718096" style={styles.icon} />
      <TextInput
        style={styles.input}
        placeholder="Search products..."
        placeholderTextColor="#a0aec0"
        value={localSearch}
        onChangeText={setLocalSearch}
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="search"
      />
      {localSearch.length > 0 && (
        <Ionicons
          name="close-circle"
          size={20}
          color="#718096"
          style={styles.clearIcon}
          onPress={() => setLocalSearch('')}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f7fafc',
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 44,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  icon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#2d3748',
  },
  clearIcon: {
    marginLeft: 8,
  },
});
