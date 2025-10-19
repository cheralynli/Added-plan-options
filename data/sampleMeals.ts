
import { Meal } from '../types';

export const sampleMeals: Meal[] = [
  {
    id: '1',
    name: 'Scrambled Eggs with Toast',
    description: 'Classic breakfast with fluffy scrambled eggs and buttered toast',
    servings: 2,
    prepTime: 5,
    cookTime: 10,
    ingredients: [
      { id: '1', name: 'Eggs', quantity: 4, unit: 'pieces', category: 'Dairy & Eggs' },
      { id: '2', name: 'Butter', quantity: 2, unit: 'tbsp', category: 'Dairy & Eggs' },
      { id: '3', name: 'Bread', quantity: 4, unit: 'slices', category: 'Bakery' },
      { id: '4', name: 'Salt', quantity: 1, unit: 'pinch', category: 'Pantry' },
      { id: '5', name: 'Black Pepper', quantity: 1, unit: 'pinch', category: 'Pantry' },
    ]
  },
  {
    id: '2',
    name: 'Chicken Caesar Salad',
    description: 'Fresh romaine lettuce with grilled chicken and caesar dressing',
    servings: 2,
    prepTime: 15,
    cookTime: 15,
    ingredients: [
      { id: '6', name: 'Chicken Breast', quantity: 2, unit: 'pieces', category: 'Meat & Seafood' },
      { id: '7', name: 'Romaine Lettuce', quantity: 1, unit: 'head', category: 'Produce' },
      { id: '8', name: 'Parmesan Cheese', quantity: 0.5, unit: 'cup', category: 'Dairy & Eggs' },
      { id: '9', name: 'Caesar Dressing', quantity: 0.25, unit: 'cup', category: 'Pantry' },
      { id: '10', name: 'Croutons', quantity: 1, unit: 'cup', category: 'Bakery' },
      { id: '11', name: 'Olive Oil', quantity: 2, unit: 'tbsp', category: 'Pantry' },
    ]
  },
  {
    id: '3',
    name: 'Spaghetti Bolognese',
    description: 'Classic Italian pasta with rich meat sauce',
    servings: 4,
    prepTime: 15,
    cookTime: 45,
    ingredients: [
      { id: '12', name: 'Ground Beef', quantity: 1, unit: 'lb', category: 'Meat & Seafood' },
      { id: '13', name: 'Spaghetti', quantity: 1, unit: 'lb', category: 'Pantry' },
      { id: '14', name: 'Onion', quantity: 1, unit: 'medium', category: 'Produce' },
      { id: '15', name: 'Garlic', quantity: 3, unit: 'cloves', category: 'Produce' },
      { id: '16', name: 'Crushed Tomatoes', quantity: 1, unit: 'can (28oz)', category: 'Pantry' },
      { id: '17', name: 'Tomato Paste', quantity: 2, unit: 'tbsp', category: 'Pantry' },
      { id: '18', name: 'Red Wine', quantity: 0.5, unit: 'cup', category: 'Beverages' },
      { id: '19', name: 'Basil', quantity: 2, unit: 'tbsp', category: 'Produce' },
      { id: '20', name: 'Oregano', quantity: 1, unit: 'tsp', category: 'Pantry' },
    ]
  },
  {
    id: '4',
    name: 'Greek Yogurt with Berries',
    description: 'Healthy snack with fresh berries and honey',
    servings: 1,
    prepTime: 5,
    cookTime: 0,
    ingredients: [
      { id: '21', name: 'Greek Yogurt', quantity: 1, unit: 'cup', category: 'Dairy & Eggs' },
      { id: '22', name: 'Mixed Berries', quantity: 0.5, unit: 'cup', category: 'Produce' },
      { id: '23', name: 'Honey', quantity: 1, unit: 'tbsp', category: 'Pantry' },
      { id: '24', name: 'Granola', quantity: 2, unit: 'tbsp', category: 'Pantry' },
    ]
  },
  {
    id: '5',
    name: 'Grilled Salmon with Vegetables',
    description: 'Healthy dinner with grilled salmon and roasted vegetables',
    servings: 2,
    prepTime: 10,
    cookTime: 25,
    ingredients: [
      { id: '25', name: 'Salmon Fillet', quantity: 2, unit: 'pieces', category: 'Meat & Seafood' },
      { id: '26', name: 'Broccoli', quantity: 1, unit: 'head', category: 'Produce' },
      { id: '27', name: 'Bell Peppers', quantity: 2, unit: 'pieces', category: 'Produce' },
      { id: '28', name: 'Zucchini', quantity: 1, unit: 'medium', category: 'Produce' },
      { id: '29', name: 'Olive Oil', quantity: 3, unit: 'tbsp', category: 'Pantry' },
      { id: '30', name: 'Lemon', quantity: 1, unit: 'piece', category: 'Produce' },
      { id: '31', name: 'Garlic Powder', quantity: 1, unit: 'tsp', category: 'Pantry' },
    ]
  },
  {
    id: '6',
    name: 'Avocado Toast',
    description: 'Simple and nutritious breakfast with mashed avocado',
    servings: 1,
    prepTime: 5,
    cookTime: 2,
    ingredients: [
      { id: '32', name: 'Avocado', quantity: 1, unit: 'piece', category: 'Produce' },
      { id: '33', name: 'Whole Grain Bread', quantity: 2, unit: 'slices', category: 'Bakery' },
      { id: '34', name: 'Lime', quantity: 0.5, unit: 'piece', category: 'Produce' },
      { id: '35', name: 'Salt', quantity: 1, unit: 'pinch', category: 'Pantry' },
      { id: '36', name: 'Red Pepper Flakes', quantity: 1, unit: 'pinch', category: 'Pantry' },
    ]
  }
];
