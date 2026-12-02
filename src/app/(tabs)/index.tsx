import { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

import { CategoryCard } from "@/components/CategoryCard";
import { categories } from "@/data/categories";

export default function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <ScrollView>
        <View style={styles.header}>
          <View style={styles.headerRow}>
            <View style={styles.brandMark}>
              <Text style={styles.brandMarkText}>C</Text>
            </View>

            <View style={styles.brandDetails}>
              <Text style={styles.appName}>CampusStore</Text>
              <Text style={styles.tagline}>Ready for your next class</Text>
            </View>

            <View style={styles.campusBadge}>
              <Text style={styles.campusLabel}>CAMPUS</Text>
              <Text style={styles.campusName}>SST Campus</Text>
            </View>
          </View>
        </View>

        <View style={styles.content}>
          <View style={styles.searchBox}>
            <Text style={styles.searchIcon}>⌕</Text>
            <TextInput
              style={styles.searchInput}
              placeholder="Search notebooks, snacks or more"
              placeholderTextColor="#8490A3"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {searchQuery.length > 0 && (
              <Pressable
                onPress={() => setSearchQuery("")}
                accessibilityRole="button"
                accessibilityLabel="Clear search"
                style={styles.clearButton}
              >
                <Text style={styles.clearButtonText}>Clear</Text>
              </Pressable>
            )}
          </View>

          {searchQuery.trim().length > 0 && (
            <Text style={styles.searchPreview}>
              Searching for: {searchQuery.trim()}
            </Text>
          )}

          <View style={styles.categorySection}>
            <Text style={styles.sectionLabel}>
              FIND YOUR EVERYDAY ESSENTIALS
            </Text>
            <Text style={styles.sectionTitle}>Shop by Category</Text>
            <Text style={styles.sectionDescription}>
              Browse study supplies, quick snacks, and the little things that
              make campus days easier.
            </Text>
            <View style={styles.sectionAccent} />
            <View style={styles.categoryGrid}>
              {categories.map((category) => (
                <CategoryCard
                  key={category.id}
                  category={category}
                  onPress={() =>
                    router.push({
                      pathname: "/category/[id]",
                      params: { id: category.id },
                    })
                  }
                />
              ))}
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#090C12",
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 24,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  brandMark: {
    width: 46,
    height: 46,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 11,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#315B91",
    backgroundColor: "#172B46",
  },
  brandMarkText: {
    color: "#73A9FF",
    fontSize: 22,
    fontWeight: "700",
  },
  brandDetails: {
    flex: 1,
    flexShrink: 1,
  },
  appName: {
    color: "#F5F7FB",
    fontSize: 18,
    fontWeight: "700",
  },
  tagline: {
    marginTop: 4,
    color: "#A9B2C1",
    fontSize: 12,
  },
  campusBadge: {
    alignItems: "flex-start",
    marginLeft: 8,
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: "#293447",
    borderRadius: 12,
    backgroundColor: "#141A24",
  },
  campusLabel: {
    color: "#73A9FF",
    fontSize: 8,
    fontWeight: "700",
    letterSpacing: 1,
  },
  campusName: {
    marginTop: 3,
    color: "#E8ECF3",
    fontSize: 11,
    fontWeight: "600",
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 24,
  },
  searchBox: {
    minHeight: 56,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: "#293447",
    borderRadius: 15,
    backgroundColor: "#141A24",
  },
  searchIcon: {
    marginRight: 10,
    color: "#73A9FF",
    fontSize: 25,
  },
  searchInput: {
    flex: 1,
    minWidth: 0,
    minHeight: 54,
    color: "#F5F7FB",
    fontSize: 14,
  },
  clearButton: {
    marginLeft: 8,
    paddingVertical: 8,
    paddingLeft: 6,
  },
  clearButtonText: {
    color: "#73A9FF",
    fontSize: 12,
    fontWeight: "700",
  },
  searchPreview: {
    marginTop: 10,
    color: "#A9B2C1",
    fontSize: 13,
  },
  categorySection: {
    marginTop: 38,
  },
  sectionLabel: {
    color: "#73A9FF",
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.2,
  },
  sectionTitle: {
    marginTop: 8,
    color: "#F5F7FB",
    fontSize: 26,
    fontWeight: "700",
  },
  sectionDescription: {
    maxWidth: 360,
    marginTop: 9,
    color: "#A9B2C1",
    fontSize: 15,
    lineHeight: 23,
  },
  sectionAccent: {
    width: 42,
    height: 4,
    marginTop: 20,
    borderRadius: 2,
    backgroundColor: "#3C87F7",
  },
  categoryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginTop: 22,
  },
});
