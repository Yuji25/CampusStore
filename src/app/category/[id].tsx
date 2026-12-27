import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ProductCard } from '@/components/ProductCard';
import type { Category } from '@/types/category';
import type { Product } from '@/types/product';
import { supabase } from '../../../utils/supabase';

type GridItem = {
  key: string;
  product: Product | null;
};

export default function CategoryDetailScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const router = useRouter();

  const [category, setCategory] = useState<Category | undefined>();
  const [categoryProducts, setCategoryProducts] = useState<Product[]>([]);
  const [error, setError] = useState('');
  const [loadedId, setLoadedId] = useState<string | null>(null);

  const missingConfig = !supabase;
  const loading = !missingConfig && Boolean(id) && loadedId !== id;
  const displayError = missingConfig
    ? 'Supabase is not configured. Check your .env file.'
    : error;

  useEffect(() => {
    if (!supabase || !id) return;

    let active = true;

    async function load() {
      if (!supabase || !id) return;

      const [categoryResult, productResult] = await Promise.all([
        supabase.from('category').select('id,name,image').eq('id', id).maybeSingle(),
        supabase
          .from('products')
          .select('id,name,image,category_id,quantity,price')
          .eq('category_id', id)
          .order('id', { ascending: true }),
      ]);

      if (!active) return;

      if (categoryResult.error) {
        setCategory(undefined);
        setCategoryProducts([]);
        setError(`Category: ${categoryResult.error.message}`);
      } else if (productResult.error) {
        setCategory(undefined);
        setCategoryProducts([]);
        setError(`Products: ${productResult.error.message}`);
      } else {
        const row = categoryResult.data;
        setCategory(row ? { ...row, id: String(row.id) } : undefined);
        setCategoryProducts(
          (productResult.data ?? []).map((item) => ({
            ...item,
            id: String(item.id),
            category_id: String(item.category_id),
            price: Number(item.price),
          })),
        );
        setError('');
      }

      setLoadedId(id);
    }

    void load();

    return () => {
      active = false;
    };
  }, [id]);

  // Pad only the UI list for odd counts so the last card stays half-width.
  // Never insert a fake product into the database.
  const gridItems: GridItem[] = categoryProducts.map((product) => ({
    key: `product-${product.id}`,
    product,
  }));

  if (gridItems.length % 2 !== 0) {
    gridItems.push({ key: 'empty-column', product: null });
  }

  const handleAddProduct = (product: Product): void => {
    Alert.alert(
      'Cart Coming Soon',
      `Cart is coming soon! You selected "${product.name}" (₹${product.price}).`,
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <Stack.Screen options={{ title: loading ? 'Category' : (category?.name ?? 'Category') }} />

      {loading ? (
        <View style={styles.stateContainer}>
          <Text style={styles.stateBody}>Loading products...</Text>
        </View>
      ) : displayError ? (
        <View style={styles.stateContainer}>
          <View style={styles.errorCard}>
            <Text style={styles.errorTitle}>Could not load category</Text>
            <Text style={styles.errorBody}>{displayError}</Text>
          </View>
          <Pressable
            style={({ pressed }) => [styles.primaryButton, pressed && styles.primaryButtonPressed]}
            onPress={() => router.back()}
            accessibilityRole="button"
            accessibilityLabel="Go back to Home"
          >
            <Text style={styles.primaryButtonText}>Back to Home</Text>
          </Pressable>
        </View>
      ) : !category ? (
        // Unknown / invalid category route (distinct from a valid category with 0 products)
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
      ) : (
        <FlatList
          data={gridItems}
          keyExtractor={(item) => item.key}
          numColumns={2}
          columnWrapperStyle={styles.columnWrapper}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <View style={styles.productWrapper}>
              {item.product && (
                <ProductCard product={item.product} onAdd={handleAddProduct} />
              )}
            </View>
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
      )}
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
    gap: 12,
    marginBottom: 14,
  },
  productWrapper: {
    flex: 1,
    minWidth: 0,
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
  errorCard: {
    width: '100%',
    backgroundColor: '#FEF2F2',
    borderColor: '#FECACA',
    borderWidth: 1,
    borderRadius: 14,
    padding: 18,
    alignItems: 'center',
    marginBottom: 20,
  },
  errorTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#991B1B',
    marginBottom: 6,
  },
  errorBody: {
    fontSize: 13,
    color: '#B91C1C',
    textAlign: 'center',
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
