export type DayKey = 'Pzt' | 'Sal' | 'Çar' | 'Per' | 'Cum' | 'Cmt' | 'Paz';

export interface DayOption {
  key: DayKey;
  label: string;
}

export const DAYS_OF_WEEK: DayOption[] = [
  { key: 'Pzt', label: 'Pazartesi' },
  { key: 'Sal', label: 'Salı' },
  { key: 'Çar', label: 'Çarşamba' },
  { key: 'Per', label: 'Perşembe' },
  { key: 'Cum', label: 'Cuma' },
  { key: 'Cmt', label: 'Cumartesi' },
  { key: 'Paz', label: 'Pazar' },
];

export interface Recipe {
  id: number;
  name: string;
  ingredients: string[];
  instructions: string[];
  prepTimeMinutes: number;
  cookTimeMinutes: number;
  servings: number;
  difficulty: string;
  cuisine: string;
  caloriesPerServing?: number;
  tags?: string[];
  image: string;
  rating?: number;
  reviewCount?: number;
  mealType?: string[];
}

export interface RecipesResponse {
  recipes: Recipe[];
  total: number;
  skip: number;
  limit: number;
}

export interface SavedRecipeEntry {
  recipe: Recipe;
  day: DayKey;
  savedAt: string;
}

export type TabParamList = {
  Liste: undefined;
  Kaydedilenler: undefined;
};

export type RootStackParamList = {
  MainTabs: undefined;
  Detay: { recipe: Recipe };
};
