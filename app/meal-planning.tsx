
import React, { useState } from 'react';
import { Text, View, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { commonStyles, colors } from '../styles/commonStyles';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import Icon from '../components/Icon';
import { useMealPlanning } from '../hooks/useMealPlanning';
import { MealType } from '../types';
import SimpleBottomSheet from '../components/BottomSheet';

const DAYS_OF_WEEK = [
  'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'
];

const MEAL_TYPES: { key: MealType; label: string; icon: string }[] = [
  { key: 'breakfast', label: 'Breakfast', icon: 'sunny-outline' },
  { key: 'lunch', label: 'Lunch', icon: 'partly-sunny-outline' },
  { key: 'dinner', label: 'Dinner', icon: 'moon-outline' },
  { key: 'snacks', label: 'Snacks', icon: 'nutrition-outline' },
];

export default function MealPlanningScreen() {
  console.log('Rendering MealPlanningScreen');
  
  const { mealPlans, meals, addMealToPlan, removeMealFromPlan, getMealPlanForDate } = useMealPlanning();
  const [selectedDay, setSelectedDay] = useState<string>('');
  const [selectedMealType, setSelectedMealType] = useState<MealType>('breakfast');
  const [showMealSelector, setShowMealSelector] = useState(false);

  const getCurrentWeekDates = () => {
    const today = new Date();
    const currentDay = today.getDay();
    const monday = new Date(today);
    monday.setDate(today.getDate() - (currentDay === 0 ? 6 : currentDay - 1));
    
    return DAYS_OF_WEEK.map((day, index) => {
      const date = new Date(monday);
      date.setDate(monday.getDate() + index);
      return {
        day,
        date: date.toISOString().split('T')[0],
        displayDate: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
      };
    });
  };

  const weekDates = getCurrentWeekDates();

  const handleAddMeal = (day: string, mealType: MealType) => {
    console.log('Adding meal for:', { day, mealType });
    setSelectedDay(day);
    setSelectedMealType(mealType);
    setShowMealSelector(true);
  };

  const handleMealSelection = (mealId: string) => {
    const selectedMeal = meals.find(meal => meal.id === mealId);
    if (selectedMeal) {
      addMealToPlan(selectedDay, selectedMealType, selectedMeal);
      setShowMealSelector(false);
    }
  };

  const handleRemoveMeal = (day: string, mealType: MealType, mealId?: string) => {
    Alert.alert(
      'Remove Meal',
      'Are you sure you want to remove this meal from your plan?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Remove', 
          style: 'destructive',
          onPress: () => removeMealFromPlan(day, mealType, mealId)
        }
      ]
    );
  };

  const renderMealSlot = (day: string, mealType: MealType) => {
    const mealPlan = getMealPlanForDate(day);
    const meal = mealPlan?.meals[mealType];
    const mealTypeInfo = MEAL_TYPES.find(mt => mt.key === mealType)!;

    if (mealType === 'snacks' && Array.isArray(meal)) {
      return (
        <View style={[commonStyles.card, { marginBottom: 8 }]}>
          <View style={[commonStyles.row, { marginBottom: 8 }]}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Icon name={mealTypeInfo.icon as any} size={16} color={colors.primary} />
              <Text style={[commonStyles.text, { marginLeft: 8, marginBottom: 0, fontWeight: '600' }]}>
                {mealTypeInfo.label}
              </Text>
            </View>
            <TouchableOpacity onPress={() => handleAddMeal(day, mealType)}>
              <Icon name="add-circle-outline" size={20} color={colors.primary} />
            </TouchableOpacity>
          </View>
          {meal.map((snack, index) => (
            <View key={`${snack.id}-${index}`} style={[commonStyles.row, { marginBottom: 4 }]}>
              <Text style={[commonStyles.textSecondary, { flex: 1 }]}>{snack.name}</Text>
              <TouchableOpacity onPress={() => handleRemoveMeal(day, mealType, snack.id)}>
                <Icon name="close-circle-outline" size={16} color={colors.error} />
              </TouchableOpacity>
            </View>
          ))}
        </View>
      );
    }

    return (
      <View style={[commonStyles.card, { marginBottom: 8 }]}>
        <View style={commonStyles.row}>
          <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
            <Icon name={mealTypeInfo.icon as any} size={16} color={colors.primary} />
            <View style={{ marginLeft: 8, flex: 1 }}>
              <Text style={[commonStyles.text, { marginBottom: 0, fontWeight: '600' }]}>
                {mealTypeInfo.label}
              </Text>
              {meal && !Array.isArray(meal) && (
                <Text style={[commonStyles.textSecondary, { fontSize: 12 }]}>
                  {meal.name}
                </Text>
              )}
            </View>
          </View>
          {meal && !Array.isArray(meal) ? (
            <TouchableOpacity onPress={() => handleRemoveMeal(day, mealType)}>
              <Icon name="close-circle-outline" size={20} color={colors.error} />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity onPress={() => handleAddMeal(day, mealType)}>
              <Icon name="add-circle-outline" size={20} color={colors.primary} />
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={commonStyles.container}>
      <View style={{ flexDirection: 'row', alignItems: 'center', padding: 20, borderBottomWidth: 1, borderBottomColor: colors.border }}>
        <TouchableOpacity onPress={() => router.back()} style={{ marginRight: 16 }}>
          <Icon name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[commonStyles.title, { marginBottom: 0, flex: 1 }]}>Meal Planning</Text>
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20 }}>
        {weekDates.map(({ day, date, displayDate }) => (
          <View key={date} style={{ marginBottom: 24 }}>
            <Text style={[commonStyles.subtitle, { marginBottom: 12 }]}>
              {day} - {displayDate}
            </Text>
            {MEAL_TYPES.map(mealType => renderMealSlot(date, mealType.key))}
          </View>
        ))}
      </ScrollView>

      <SimpleBottomSheet
        isVisible={showMealSelector}
        onClose={() => setShowMealSelector(false)}
      >
        <View style={{ padding: 20 }}>
          <Text style={[commonStyles.subtitle, { marginBottom: 20 }]}>
            Select a meal for {selectedMealType}
          </Text>
          <ScrollView style={{ maxHeight: 400 }}>
            {meals.map(meal => (
              <TouchableOpacity
                key={meal.id}
                style={[commonStyles.card, { marginBottom: 12 }]}
                onPress={() => handleMealSelection(meal.id)}
              >
                <Text style={[commonStyles.text, { fontWeight: '600', marginBottom: 4 }]}>
                  {meal.name}
                </Text>
                {meal.description && (
                  <Text style={[commonStyles.textSecondary, { marginBottom: 8 }]}>
                    {meal.description}
                  </Text>
                )}
                <View style={commonStyles.row}>
                  <Text style={commonStyles.textSecondary}>
                    Serves {meal.servings}
                  </Text>
                  {meal.prepTime && (
                    <Text style={commonStyles.textSecondary}>
                      {meal.prepTime + (meal.cookTime || 0)} min
                    </Text>
                  )}
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </SimpleBottomSheet>
    </SafeAreaView>
  );
}
