import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { Product } from '@/data/products';

type ProductCardProps = {
  product: Product;
  onAdd: (product: Product) => void;
};

export function ProductCard({ product, onAdd }: ProductCardProps) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: product.image }} style={styles.image} resizeMode="cover" />
      <View style={styles.details}>
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>
        <Text style={styles.quantity}>{product.quantity}</Text>
        <Text style={styles.price}>₹{product.price}</Text>
        <Pressable
          style={styles.addButton}
          onPress={() => onAdd(product)}
          accessibilityRole="button"
          accessibilityLabel={`Add ${product.name}`}>
          <Text style={styles.addButtonText}>ADD</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    marginBottom: 14,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#293447',
    borderRadius: 16,
    backgroundColor: '#141A24',
  },
  image: {
    width: '100%',
    height: 118,
    backgroundColor: '#212225',
  },
  details: {
    padding: 12,
  },
  name: {
    minHeight: 38,
    color: '#F5F7FB',
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 19,
  },
  quantity: {
    marginTop: 5,
    color: '#A9B2C1',
    fontSize: 12,
  },
  price: {
    marginTop: 9,
    color: '#F5F7FB',
    fontSize: 16,
    fontWeight: '700',
  },
  addButton: {
    minHeight: 38,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 11,
    borderRadius: 10,
    backgroundColor: '#245BA6',
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.7,
  },
});
