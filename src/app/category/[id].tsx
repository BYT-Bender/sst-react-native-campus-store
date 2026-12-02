import { Stack, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Alert, FlatList, StyleSheet, Text, View } from 'react-native';

import { ProductCard } from '@/components/ProductCard';
import { categories } from '@/data/categories';
import { products } from '@/data/products';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find((item) => item.id === id);
  const categoryProducts = products.filter((product) => product.categoryId === id);

  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />
      {category ? (
        <FlatList
          style={styles.list}
          contentContainerStyle={styles.listContent}
          data={categoryProducts}
          renderItem={({ item }) => (
            <ProductCard
              product={item}
              onAdd={(selectedProduct) =>
                Alert.alert(selectedProduct.name, 'The cart is coming soon.')
              }
            />
          )}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.productRow}
          ListHeaderComponent={
            <View style={styles.header}>
              <Text style={styles.eyebrow}>CAMPUSSTORE CATEGORY</Text>
              <Text style={styles.title}>{category.name}</Text>
              <Text style={styles.description}>
                {categoryProducts.length} campus essentials in this category
              </Text>
            </View>
          }
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text style={styles.emptyTitle}>No products yet</Text>
              <Text style={styles.description}>
                There are no campus essentials in this category right now.
              </Text>
            </View>
          }
        />
      ) : (
        <View style={styles.invalidState}>
          <Text style={styles.title}>Category not found</Text>
          <Text style={styles.description}>
            This category is not available. Go back and choose another category.
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#090C12',
  },
  list: {
    flex: 1,
  },
  listContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 24,
  },
  header: {
    paddingBottom: 22,
  },
  eyebrow: {
    color: '#73A9FF',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.2,
  },
  title: {
    marginTop: 10,
    color: '#F5F7FB',
    fontSize: 27,
    fontWeight: '700',
  },
  description: {
    marginTop: 10,
    color: '#A9B2C1',
    fontSize: 15,
    lineHeight: 23,
  },
  productRow: {
    justifyContent: 'space-between',
  },
  emptyState: {
    alignItems: 'center',
    paddingTop: 38,
    paddingHorizontal: 12,
  },
  emptyTitle: {
    color: '#F5F7FB',
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
  },
  invalidState: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingBottom: 32,
  },
});
