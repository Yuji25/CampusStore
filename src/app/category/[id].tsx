import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { categories } from '@/data/categories';

export default function CategoryDetailScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const router = useRouter();

  const category = categories.find((item) => item.id === id);

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      {category ? (
        <View style={styles.content}>
          <View style={styles.bannerCard}>
            <Image
              source={{ uri: category.image }}
              style={styles.bannerImage}
              resizeMode="cover"
            />
            <View style={styles.bannerBody}>
              <Text style={styles.categoryTitle}>{category.name}</Text>
              <Text style={styles.categorySubtitle}>
                Browse campus essentials in {category.name}
              </Text>
            </View>
          </View>

          <View style={styles.placeholderCard}>
            <Text style={styles.placeholderTitle}>Products coming next</Text>
            <Text style={styles.placeholderBody}>
              In Assignment 4, this screen will display all campus products belonging to{' '}
              {category.name}.
            </Text>
          </View>
        </View>
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyTitle}>Category not found</Text>
          <Text style={styles.emptyBody}>
            We couldn&apos;t find a category matching &quot;{id ?? 'unknown'}&quot;.
          </Text>
          <Pressable
            style={({ pressed }) => [styles.backButton, pressed && styles.backButtonPressed]}
            onPress={() => router.back()}
            accessibilityRole="button"
            accessibilityLabel="Go back to Home"
          >
            <Text style={styles.backButtonText}>Go Back</Text>
          </Pressable>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F5F7FB',
  },
  content: {
    flex: 1,
    padding: 16,
    gap: 16,
  },
  bannerCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E6EAF2',
    overflow: 'hidden',
  },
  bannerImage: {
    width: '100%',
    height: 160,
    backgroundColor: '#EDF2F9',
  },
  bannerBody: {
    padding: 16,
  },
  categoryTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#132238',
  },
  categorySubtitle: {
    fontSize: 14,
    color: '#5B6B82',
    marginTop: 4,
  },
  placeholderCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E6EAF2',
    padding: 18,
  },
  placeholderTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A73E8',
    marginBottom: 6,
  },
  placeholderBody: {
    fontSize: 14,
    lineHeight: 20,
    color: '#5B6B82',
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#132238',
    marginBottom: 8,
  },
  emptyBody: {
    fontSize: 14,
    color: '#5B6B82',
    textAlign: 'center',
    marginBottom: 20,
  },
  backButton: {
    backgroundColor: '#1A73E8',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
  },
  backButtonPressed: {
    opacity: 0.85,
  },
  backButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
});
