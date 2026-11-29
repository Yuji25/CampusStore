import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ProductCard } from '@/components/ProductCard';
import { categories } from '@/data/categories';
import { products, type Product } from '@/data/products';

export default function CategoryDetailScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const router = useRouter();

  const category = categories.find((item) => item.id === id);
  const categoryProducts = products.filter((product) => product.categoryId === id);

  const handleAddProduct = (product: Product): void => {
    Alert.alert(
      'Cart Coming Soon',
      `Cart is coming soon! You selected "${product.name}" (₹${product.price}).`,
    );
  };

  // Unknown / invalid category route (distinct from a valid category with 0 products)
  if (!category) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['bottom']}>
        <Stack.Screen options={{ title: 'Category' }} />
        <View style={styles.stateContainer}>
          <Text style={styles.stateTitle}>Category not found</Text>
          <Text style={styles.stateBody}>
            We couldn&apos;t find a category matching &quot;{id ?? 'unknown'}&quot;.
          </Text>
          <Pressable
            style={({ pressed }) => [styles.primaryButton, pressed && styles.primaryButtonPressed]}
            onPress={() => router.back()}
            accessibilityRole="button"
            accessibilityLabel="Go back to Home"
          >
            <Text style={styles.primaryButtonText}>Back to Home</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <Stack.Screen options={{ title: category.name }} />

      <FlatList
        data={categoryProducts}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <ProductCard product={item} onAdd={handleAddProduct} />
        )}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.categoryTitle}>{category.name}</Text>
            <Text style={styles.productCount}>
              {categoryProducts.length}{' '}
              {categoryProducts.length === 1 ? 'item' : 'items'} available
            </Text>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyCatalogCard}>
            <Text style={styles.emptyCatalogTitle}>No products in {category.name} yet</Text>
            <Text style={styles.emptyCatalogBody}>
              This category is active, but there are currently 0 items stocked here. Check back
              soon!
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F5F7FB',
  },
  listContent: {
    padding: 16,
    paddingBottom: 24,
    flexGrow: 1,
  },
  columnWrapper: {
    justifyContent: 'space-between',
  },
  header: {
    marginBottom: 16,
  },
  categoryTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#132238',
  },
  productCount: {
    fontSize: 14,
    color: '#5B6B82',
    marginTop: 4,
  },
  emptyCatalogCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E6EAF2',
    padding: 20,
    alignItems: 'center',
    marginTop: 12,
  },
  emptyCatalogTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#132238',
    marginBottom: 6,
    textAlign: 'center',
  },
  emptyCatalogBody: {
    fontSize: 14,
    lineHeight: 20,
    color: '#5B6B82',
    textAlign: 'center',
  },
  stateContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  stateTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#132238',
    marginBottom: 8,
  },
  stateBody: {
    fontSize: 14,
    color: '#5B6B82',
    textAlign: 'center',
    marginBottom: 20,
  },
  primaryButton: {
    backgroundColor: '#1A73E8',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
  },
  primaryButtonPressed: {
    opacity: 0.85,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
});
