import { Recipe, RecipesResponse } from '../types/recipe';

// K02 Varyant d: Tüm tarifler 26-50
export const RECIPES_API_URL = 'https://dummyjson.com/recipes?limit=25&skip=25';

export async function fetchRecipes(): Promise<Recipe[]> {
  const response = await fetch(RECIPES_API_URL);

  if (!response.ok) {
    throw new Error(`Sunucu hatası: ${response.status}`);
  }

  const data: RecipesResponse = await response.json();
  return data.recipes ?? [];
}
