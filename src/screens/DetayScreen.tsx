import React, { useEffect, useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { DAYS_OF_WEEK, DayKey, RootStackParamList } from '../types/recipe';
import { useSavedRecipes } from '../context/SavedRecipesContext';

type DetayRouteProp = RouteProp<RootStackParamList, 'Detay'>;

export default function DetayScreen() {
  const route = useRoute<DetayRouteProp>();
  const { recipe } = route.params;

  const { getSavedEntry, saveRecipe, removeRecipe } = useSavedRecipes();
  const savedEntry = getSavedEntry(recipe.id);

  const [selectedDay, setSelectedDay] = useState<DayKey>(savedEntry?.day ?? 'Pzt');

  useEffect(() => {
    if (savedEntry) {
      setSelectedDay(savedEntry.day);
    }
  }, [savedEntry]);

  const totalMinutes = recipe.prepTimeMinutes + recipe.cookTimeMinutes;
  const isAlreadySaved = Boolean(savedEntry);
  const isDayChanged = savedEntry && savedEntry.day !== selectedDay;

  const handleSaveOrUpdate = async () => {
    await saveRecipe(recipe, selectedDay);
  };

  const handleRemove = async () => {
    await removeRecipe(recipe.id);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Image source={{ uri: recipe.image }} style={styles.heroImage} />

      <View style={styles.body}>
        <Text style={styles.title}>{recipe.name}</Text>

        <View style={styles.statsGrid}>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Mutfak</Text>
            <Text style={styles.statValue}>{recipe.cuisine}</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Zorluk</Text>
            <Text style={styles.statValue}>{recipe.difficulty}</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Porsiyon</Text>
            <Text style={styles.statValue}>{recipe.servings} kişilik</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Hazırlık</Text>
            <Text style={styles.statValue}>{recipe.prepTimeMinutes} dk</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Pişirme</Text>
            <Text style={styles.statValue}>{recipe.cookTimeMinutes} dk</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Toplam</Text>
            <Text style={styles.statValue}>⏱ {totalMinutes} dk</Text>
          </View>
        </View>

        {/* Konuya özel beklenti: Kaydederken haftanın gününe atama (Pzt–Paz) */}
        <View style={styles.planCard}>
          <Text style={styles.planTitle}>Haftalık Menü Günü Seçin</Text>
          <View style={styles.daysRow}>
            {DAYS_OF_WEEK.map((day) => {
              const active = selectedDay === day.key;
              return (
                <TouchableOpacity
                  key={day.key}
                  style={[styles.dayChip, active && styles.dayChipActive]}
                  onPress={() => setSelectedDay(day.key)}
                >
                  <Text style={[styles.dayChipText, active && styles.dayChipTextActive]}>
                    {day.key}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {!isAlreadySaved ? (
            <TouchableOpacity style={styles.saveButton} onPress={handleSaveOrUpdate}>
              <Ionicons name="bookmark-outline" size={20} color="#FFFFFF" />
              <Text style={styles.saveButtonText}>Kaydet ({selectedDay})</Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.actionStack}>
              {isDayChanged && (
                <TouchableOpacity style={styles.saveButton} onPress={handleSaveOrUpdate}>
                  <Ionicons name="calendar-outline" size={20} color="#FFFFFF" />
                  <Text style={styles.saveButtonText}>Günü Güncelle ({selectedDay})</Text>
                </TouchableOpacity>
              )}
              <TouchableOpacity style={styles.removeButton} onPress={handleRemove}>
                <Ionicons name="trash-outline" size={20} color="#FFFFFF" />
                <Text style={styles.saveButtonText}>
                  Kaydedilenlerden çıkar ({savedEntry?.day})
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Malzemeler</Text>
          {recipe.ingredients.map((ingredient, index) => (
            <View key={`${index}-${ingredient}`} style={styles.listRow}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.listText}>{ingredient}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Hazırlanışı</Text>
          {recipe.instructions.map((step, index) => (
            <View key={`${index}-${step}`} style={styles.stepRow}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>{index + 1}</Text>
              </View>
              <Text style={styles.listText}>{step}</Text>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  content: {
    paddingBottom: 32,
  },
  heroImage: {
    width: '100%',
    height: 240,
    backgroundColor: '#E5E7EB',
  },
  body: {
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 14,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 18,
  },
  statBox: {
    width: '31.5%',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  statLabel: {
    fontSize: 11,
    color: '#6B7280',
    marginBottom: 2,
  },
  statValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
  },
  planCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  planTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 10,
  },
  daysRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  dayChip: {
    flex: 1,
    marginHorizontal: 2,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
  },
  dayChipActive: {
    backgroundColor: '#EA580C',
  },
  dayChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#374151',
  },
  dayChipTextActive: {
    color: '#FFFFFF',
  },
  actionStack: {
    gap: 8,
  },
  saveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#EA580C',
    paddingVertical: 13,
    borderRadius: 10,
  },
  removeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#DC2626',
    paddingVertical: 13,
    borderRadius: 10,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
  section: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 10,
  },
  listRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 6,
  },
  bullet: {
    fontSize: 16,
    color: '#EA580C',
    marginRight: 8,
    lineHeight: 22,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  stepNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FFF7ED',
    borderWidth: 1,
    borderColor: '#FDBA74',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    marginTop: 1,
  },
  stepNumberText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#C2410C',
  },
  listText: {
    flex: 1,
    fontSize: 14,
    color: '#374151',
    lineHeight: 21,
  },
});
