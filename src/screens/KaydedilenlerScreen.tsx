import React, { useMemo } from 'react';
import {
  Image,
  SectionList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { CompositeNavigationProp, useNavigation } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { useSavedRecipes } from '../context/SavedRecipesContext';
import {
  DAYS_OF_WEEK,
  RootStackParamList,
  SavedRecipeEntry,
  TabParamList,
} from '../types/recipe';

type KaydedilenlerNavProp = CompositeNavigationProp<
  BottomTabNavigationProp<TabParamList, 'Kaydedilenler'>,
  NativeStackNavigationProp<RootStackParamList>
>;

interface DaySection {
  title: string;
  dayKey: string;
  data: SavedRecipeEntry[];
}

export default function KaydedilenlerScreen() {
  const navigation = useNavigation<KaydedilenlerNavProp>();
  const { savedItems, isLoaded, removeRecipe } = useSavedRecipes();

  // Konuya özel beklenti: Tarifleri güne göre gruplayarak gösterme
  const sections: DaySection[] = useMemo(() => {
    return DAYS_OF_WEEK.map((day) => ({
      title: `${day.label} (${day.key})`,
      dayKey: day.key,
      data: savedItems.filter((item) => item.day === day.key),
    })).filter((section) => section.data.length > 0);
  }, [savedItems]);

  if (!isLoaded) {
    return (
      <View style={styles.centered}>
        <Text style={styles.emptySubtitle}>Yükleniyor...</Text>
      </View>
    );
  }

  if (sections.length === 0) {
    return (
      <View style={styles.centered}>
        <Ionicons name="calendar-outline" size={56} color="#D1D5DB" />
        <Text style={styles.emptyTitle}>Henüz kaydedilmiş tarif yok</Text>
        <Text style={styles.emptySubtitle}>
          Liste ekranından bir tarif seçip haftanın bir gününe kaydedebilirsiniz.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <SectionList
        sections={sections}
        keyExtractor={(item) => `${item.day}-${item.recipe.id}`}
        contentContainerStyle={styles.listContent}
        stickySectionHeadersEnabled={false}
        renderSectionHeader={({ section }) => (
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <Text style={styles.sectionCount}>{section.data.length} tarif</Text>
          </View>
        )}
        renderItem={({ item }) => {
          const totalMinutes =
            item.recipe.prepTimeMinutes + item.recipe.cookTimeMinutes;

          return (
            <TouchableOpacity
              style={styles.card}
              activeOpacity={0.8}
              onPress={() => navigation.navigate('Detay', { recipe: item.recipe })}
            >
              <Image source={{ uri: item.recipe.image }} style={styles.thumbnail} />
              <View style={styles.cardContent}>
                <Text style={styles.recipeName} numberOfLines={2}>
                  {item.recipe.name}
                </Text>
                <Text style={styles.metaText}>
                  {item.recipe.difficulty} • ⏱ {totalMinutes} dk
                </Text>
              </View>
              <TouchableOpacity
                style={styles.deleteBtn}
                onPress={() => removeRecipe(item.recipe.id)}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              >
                <Ionicons name="trash-outline" size={20} color="#EF4444" />
              </TouchableOpacity>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 28,
    backgroundColor: '#F9FAFB',
  },
  emptyTitle: {
    marginTop: 14,
    fontSize: 18,
    fontWeight: '700',
    color: '#374151',
  },
  emptySubtitle: {
    marginTop: 6,
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 20,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
    paddingTop: 8,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 14,
    marginBottom: 8,
    paddingHorizontal: 4,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#EA580C',
  },
  sectionCount: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6B7280',
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 10,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#F3F4F6',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  thumbnail: {
    width: 60,
    height: 60,
    borderRadius: 10,
    backgroundColor: '#E5E7EB',
  },
  cardContent: {
    flex: 1,
    marginLeft: 12,
    marginRight: 8,
  },
  recipeName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  metaText: {
    fontSize: 13,
    color: '#4B5563',
  },
  deleteBtn: {
    padding: 6,
  },
});
