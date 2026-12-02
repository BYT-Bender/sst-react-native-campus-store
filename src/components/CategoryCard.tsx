import { Image, Pressable, StyleSheet, Text } from 'react-native';

import { Category } from '@/data/categories';

type CategoryCardProps = {
  category: Category;
  onPress: () => void;
};

export function CategoryCard({ category, onPress }: CategoryCardProps) {
  return (
    <Pressable
      style={styles.card}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Browse ${category.name}`}>
      <Image source={{ uri: category.image }} style={styles.image} resizeMode="cover" />
      <Text style={styles.name}>{category.name}</Text>
    </Pressable>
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
    height: 106,
    backgroundColor: '#212225',
  },
  name: {
    paddingHorizontal: 12,
    paddingVertical: 12,
    color: '#F5F7FB',
    fontSize: 14,
    fontWeight: '600',
  },
});
