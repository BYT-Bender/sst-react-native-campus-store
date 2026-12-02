import { Stack, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet, Text, View } from 'react-native';

import { categories } from '@/data/categories';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find((item) => item.id === id);

  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />
      {category ? (
        <View style={styles.content}>
          <Text style={styles.eyebrow}>CAMPUSSTORE CATEGORY</Text>
          <Text style={styles.title}>{category.name}</Text>
          <Text style={styles.description}>Products coming next.</Text>
        </View>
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
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingBottom: 32,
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
});
