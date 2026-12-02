import { Stack, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';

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
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.eyebrow}>CAMPUSSTORE CATEGORY</Text>
          <Text style={styles.title}>{category.name}</Text>
          <Text style={styles.description}>
            Explore {categoryProducts.length} campus essentials in this category.
          </Text>
          <View style={styles.productGrid}>
            {categoryProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAdd={(selectedProduct) =>
                  Alert.alert(selectedProduct.name, 'The cart is coming soon.')
                }
              />
            ))}
          </View>
        </ScrollView>
      ) : (
        <View style={styles.content}>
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
  content: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 24,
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
  productGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 22,
  },
});
