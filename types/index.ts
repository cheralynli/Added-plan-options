
export interface Ingredient {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  category?: string;
}

export interface Meal {
  id: string;
  name: string;
  description?: string;
  ingredients: Ingredient[];
  servings: number;
  prepTime?: number;
  cookTime?: number;
}

export interface MealPlan {
  id: string;
  date: string;
  meals: {
    breakfast?: Meal;
    lunch?: Meal;
    dinner?: Meal;
    snacks?: Meal[];
  };
}

export interface GroceryItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  category: string;
  isChecked: boolean;
  fromMeals: string[]; // Array of meal names that require this ingredient
}

export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snacks';

export const INGREDIENT_CATEGORIES = [
  'Produce',
  'Meat & Seafood',
  'Dairy & Eggs',
  'Pantry',
  'Frozen',
  'Bakery',
  'Beverages',
  'Snacks',
  'Other'
] as const;

export type IngredientCategory = typeof INGREDIENT_CATEGORIES[number];
