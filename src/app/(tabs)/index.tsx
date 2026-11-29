import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CategoryCard } from '@/components/CategoryCard';
import { categories, type Category } from '@/data/categories';

export default function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();

  const handleCategoryPress = (category: Category): void => {
    router.push({
      pathname: '/category/[id]',
      params: { id: category.id },
    });
  };

  const trimmedQuery = searchQuery.trim();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      {/* Header Section */}
      <View style={styles.header}>
        <View style={styles.headerTopRow}>
          <View>
            <Text style={styles.appName}>CampusStore</Text>
            <Text style={styles.tagline}>Ready for your next class</Text>
          </View>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>10 min</Text>
          </View>
        </View>

        <View style={styles.locationRow}>
          <Text style={styles.locationLabel}>Delivering to:</Text>
          <Text style={styles.locationValue}>Uniworld 1 • Boys Block B3</Text>
        </View>
      </View>

      {/* Controlled Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchRow}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search notebooks, snacks, bottles..."
            placeholderTextColor="#7A869A"
            returnKeyType="search"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <Pressable
              style={styles.clearButton}
              onPress={() => setSearchQuery('')}
              accessibilityRole="button"
              accessibilityLabel="Clear search"
            >
              <Text style={styles.clearButtonText}>Clear</Text>
            </Pressable>
          )}
        </View>

        {trimmedQuery.length > 0 && (
          <View style={styles.searchPreview}>
            <Text style={styles.searchPreviewText}>
              Searching for: <Text style={styles.searchPreviewQuery}>{trimmedQuery}</Text>
            </Text>
          </View>
        )}
      </View>

      {/* Main Scrollable Content */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Shop by Category</Text>
          <Text style={styles.sectionIntro}>
            Explore everyday campus essentials — from lecture stationery and study gear to quick
            hostel snacks and room supplies.
          </Text>
        </View>

        <View style={styles.categoryGrid}>
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              onPress={handleCategoryPress}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F5F7FB',
  },
  header: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#E6EAF2',
  },
  headerTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  appName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#132238',
  },
  tagline: {
    fontSize: 13,
    color: '#5B6B82',
    marginTop: 2,
  },
  badge: {
    backgroundColor: '#E8F0FE',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1A73E8',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    gap: 6,
  },
  locationLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#5B6B82',
  },
  locationValue: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1A73E8',
  },
  searchContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E6EAF2',
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F4FA',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#DCE3F0',
    paddingRight: 8,
  },
  searchInput: {
    flex: 1,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 15,
    color: '#132238',
  },
  clearButton: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
    backgroundColor: '#DCE3F0',
  },
  clearButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#132238',
  },
  searchPreview: {
    marginTop: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: '#E8F0FE',
    borderRadius: 8,
  },
  searchPreviewText: {
    fontSize: 13,
    color: '#132238',
  },
  searchPreviewQuery: {
    fontWeight: '700',
    color: '#1A73E8',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 24,
  },
  sectionHeader: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#132238',
    marginBottom: 6,
  },
  sectionIntro: {
    fontSize: 14,
    lineHeight: 20,
    color: '#5B6B82',
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
});
