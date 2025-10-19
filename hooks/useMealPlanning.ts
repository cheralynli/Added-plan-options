
import { useState, useEffect } from 'react';
import { Meal, MealPlan, GroceryItem, MealType, Ingredient } from '../types';
import { sampleMeals } from '../data/sampleMeals';

export const useMealPlanning = () => {
  const [meals, setMeals] = useState<Meal[]>(sampleMeals);
  const [mealPlans, setMealPlans] = useState<MealPlan[]>([]);
  const [groceryList, setGroceryList] = useState<GroceryItem[]>([]);

  // Add a new meal to the meals list
  const addMeal = (meal: Meal) => {
    console.log('Adding new meal to meals list:', meal.name);
    setMeals(prev => [...prev, meal]);
  };

  // Generate grocery list from meal plans
  const generateGroceryList = () => {
    console.log('Generating grocery list from meal plans:', mealPlans);
    
    const ingredientMap = new Map<string, GroceryItem>();

    mealPlans.forEach(plan => {
      Object.entries(plan.meals).forEach(([mealType, meal]) => {
        if (meal && !Array.isArray(meal)) {
          // Handle single meal (breakfast, lunch, dinner)
          meal.ingredients.forEach(ingredient => {
            addIngredientToMap(ingredientMap, ingredient, meal.name);
          });
        } else if (Array.isArray(meal)) {
          // Handle snacks array
          meal.forEach(snack => {
            snack.ingredients.forEach(ingredient => {
              addIngredientToMap(ingredientMap, ingredient, snack.name);
            });
          });
        }
      });
    });

    const newGroceryList = Array.from(ingredientMap.values());
    console.log('Generated grocery list:', newGroceryList);
    setGroceryList(newGroceryList);
  };

  const addIngredientToMap = (map: Map<string, GroceryItem>, ingredient: Ingredient, mealName: string) => {
    const key = `${ingredient.name.toLowerCase()}-${ingredient.unit}`;
    
    if (map.has(key)) {
      const existing = map.get(key)!;
      existing.quantity += ingredient.quantity;
      if (!existing.fromMeals.includes(mealName)) {
        existing.fromMeals.push(mealName);
      }
    } else {
      map.set(key, {
        id: ingredient.id + '-grocery',
        name: ingredient.name,
        quantity: ingredient.quantity,
        unit: ingredient.unit,
        category: ingredient.category || 'Other',
        isChecked: false,
        fromMeals: [mealName]
      });
    }
  };

  const addMealToPlan = (date: string, mealType: MealType, meal: Meal) => {
    console.log('Adding meal to plan:', { date, mealType, meal: meal.name });
    
    setMealPlans(prev => {
      const existingPlanIndex = prev.findIndex(plan => plan.date === date);
      
      if (existingPlanIndex >= 0) {
        const updatedPlans = [...prev];
        const existingPlan = { ...updatedPlans[existingPlanIndex] };
        
        if (mealType === 'snacks') {
          existingPlan.meals.snacks = existingPlan.meals.snacks 
            ? [...existingPlan.meals.snacks, meal]
            : [meal];
        } else {
          existingPlan.meals[mealType] = meal;
        }
        
        updatedPlans[existingPlanIndex] = existingPlan;
        return updatedPlans;
      } else {
        const newPlan: MealPlan = {
          id: `plan-${date}`,
          date,
          meals: mealType === 'snacks' 
            ? { snacks: [meal] }
            : { [mealType]: meal }
        };
        return [...prev, newPlan];
      }
    });
  };

  const removeMealFromPlan = (date: string, mealType: MealType, mealId?: string) => {
    console.log('Removing meal from plan:', { date, mealType, mealId });
    
    setMealPlans(prev => {
      return prev.map(plan => {
        if (plan.date === date) {
          const updatedPlan = { ...plan };
          
          if (mealType === 'snacks' && mealId) {
            updatedPlan.meals.snacks = updatedPlan.meals.snacks?.filter(snack => snack.id !== mealId);
          } else {
            delete updatedPlan.meals[mealType];
          }
          
          return updatedPlan;
        }
        return plan;
      }).filter(plan => {
        // Remove empty meal plans
        const hasAnyMeal = Object.values(plan.meals).some(meal => 
          meal && (Array.isArray(meal) ? meal.length > 0 : true)
        );
        return hasAnyMeal;
      });
    });
  };

  const toggleGroceryItem = (itemId: string) => {
    console.log('Toggling grocery item:', itemId);
    setGroceryList(prev => 
      prev.map(item => 
        item.id === itemId 
          ? { ...item, isChecked: !item.isChecked }
          : item
      )
    );
  };

  const clearGroceryList = () => {
    console.log('Clearing grocery list');
    setGroceryList([]);
  };

  const getMealPlanForDate = (date: string): MealPlan | undefined => {
    return mealPlans.find(plan => plan.date === date);
  };

  // Auto-generate grocery list when meal plans change
  useEffect(() => {
    if (mealPlans.length > 0) {
      generateGroceryList();
    } else {
      setGroceryList([]);
    }
  }, [mealPlans]);

  return {
    meals,
    mealPlans,
    groceryList,
    addMeal,
    addMealToPlan,
    removeMealFromPlan,
    toggleGroceryItem,
    clearGroceryList,
    getMealPlanForDate,
    generateGroceryList
  };
};
