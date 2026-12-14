import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { DayKey, Recipe, SavedRecipeEntry } from '../types/recipe';

const STORAGE_KEY = '@bsm447_saved_recipes_B211210575';

interface SavedRecipesContextValue {
  savedItems: SavedRecipeEntry[];
  isLoaded: boolean;
  saveRecipe: (recipe: Recipe, day: DayKey) => Promise<void>;
  removeRecipe: (id: number) => Promise<void>;
  getSavedEntry: (id: number) => SavedRecipeEntry | undefined;
}

const SavedRecipesContext = createContext<SavedRecipesContextValue | undefined>(undefined);

export function SavedRecipesProvider({ children }: { children: React.ReactNode }) {
  const [savedItems, setSavedItems] = useState<SavedRecipeEntry[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    let mounted = true;
    const loadSaved = async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw && mounted) {
          const parsed: SavedRecipeEntry[] = JSON.parse(raw);
          setSavedItems(parsed);
        }
      } catch (error) {
        console.error('Kaydedilenler yüklenemedi:', error);
      } finally {
        if (mounted) {
          setIsLoaded(true);
        }
      }
    };
    loadSaved();
    return () => {
      mounted = false;
    };
  }, []);

  const persist = async (nextItems: SavedRecipeEntry[]) => {
    setSavedItems(nextItems);
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(nextItems));
    } catch (error) {
      console.error('Kaydedilenler saklanamadı:', error);
    }
  };

  const saveRecipe = useCallback(
    async (recipe: Recipe, day: DayKey) => {
      const existingIndex = savedItems.findIndex((entry) => entry.recipe.id === recipe.id);
      const newEntry: SavedRecipeEntry = {
        recipe,
        day,
        savedAt: new Date().toISOString(),
      };

      const nextItems =
        existingIndex >= 0
          ? savedItems.map((entry, idx) => (idx === existingIndex ? newEntry : entry))
          : [newEntry, ...savedItems];

      await persist(nextItems);
    },
    [savedItems]
  );

  const removeRecipe = useCallback(
    async (id: number) => {
      const nextItems = savedItems.filter((entry) => entry.recipe.id !== id);
      await persist(nextItems);
    },
    [savedItems]
  );

  const getSavedEntry = useCallback(
    (id: number) => savedItems.find((entry) => entry.recipe.id === id),
    [savedItems]
  );

  return (
    <SavedRecipesContext.Provider
      value={{ savedItems, isLoaded, saveRecipe, removeRecipe, getSavedEntry }}
    >
      {children}
    </SavedRecipesContext.Provider>
  );
}

export function useSavedRecipes() {
  const ctx = useContext(SavedRecipesContext);
  if (!ctx) {
    throw new Error('useSavedRecipes must be used inside SavedRecipesProvider');
  }
  return ctx;
}
