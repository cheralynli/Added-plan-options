
import React, { useState } from 'react';
import { Text, View, TouchableOpacity, ScrollView } from 'react-native';
import { commonStyles, colors } from '../styles/commonStyles';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import Icon from '../components/Icon';
import { useMealPlanning } from '../hooks/useMealPlanning';
import { Meal } from '../types';
import SimpleBottomSheet from '../components/BottomSheet';

export default function MealsScreen() {
  console.log('Rendering MealsScreen');
  
  const { meals } = useMealPlanning();
  const [selectedMeal, setSelectedMeal] = useState<Meal | null>(null);
  const [showMealDetails, setShowMealDetails] = useState(false);

  const handleMealPress = (meal: Meal) => {
    console.log('Selected meal:', meal.name);
    setSelectedMeal(meal);
    setShowMealDetails(true);
  };

  const handleCreateMeal = () => {
    console.log('Navigating to create meal screen');
    router.push('/create-meal');
  };

  const renderMealCard = (meal: Meal) => (
    <TouchableOpacity
      key={meal.id}
      style={[commonStyles.card, { marginBottom: 16 }]}
      onPress={() => handleMealPress(meal)}
    >
      <View style={commonStyles.row}>
        <View style={{ flex: 1 }}>
          <Text style={[commonStyles.text, { fontWeight: '600', marginBottom: 4 }]}>
            {meal.name}
          </Text>
          {meal.description && (
            <Text style={[commonStyles.textSecondary, { marginBottom: 8 }]}>
              {meal.description}
            </Text>
          )}
          <View style={commonStyles.row}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginRight: 16 }}>
              <Icon name="people-outline" size={14} color={colors.textSecondary} />
              <Text style={[commonStyles.textSecondary, { marginLeft: 4, fontSize: 12 }]}>
                Serves {meal.servings}
              </Text>
            </View>
            {meal.prepTime && (
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Icon name="time-outline" size={14} color={colors.textSecondary} />
                <Text style={[commonStyles.textSecondary, { marginLeft: 4, fontSize: 12 }]}>
                  {meal.prepTime + (meal.cookTime || 0)} min
                </Text>
              </View>
            )}
          </View>
        </View>
        <Icon name="chevron-forward" size={20} color={colors.textSecondary} />
      </View>
    </TouchableOpacity>
  );

  const renderMealDetails = () => {
    if (!selectedMeal) return null;

    return (
      <View style={{ padding: 20 }}>
        <Text style={[commonStyles.title, { marginBottom: 8 }]}>
          {selectedMeal.name}
        </Text>
        
        {selectedMeal.description && (
          <Text style={[commonStyles.text, { marginBottom: 16 }]}>
            {selectedMeal.description}
          </Text>
        )}

        <View style={[commonStyles.row, { marginBottom: 20 }]}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginRight: 24 }}>
            <Icon name="people-outline" size={16} color={colors.primary} />
            <Text style={[commonStyles.text, { marginLeft: 8 }]}>
              Serves {selectedMeal.servings}
            </Text>
          </View>
          {selectedMeal.prepTime && (
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Icon name="time-outline" size={16} color={colors.primary} />
              <Text style={[commonStyles.text, { marginLeft: 8 }]}>
                {selectedMeal.prepTime + (selectedMeal.cookTime || 0)} min
              </Text>
            </View>
          )}
        </View>

        <Text style={[commonStyles.subtitle, { marginBottom: 12 }]}>
          Ingredients
        </Text>
        
        <ScrollView style={{ maxHeight: 300 }}>
          {selectedMeal.ingredients.map((ingredient, index) => (
            <View key={ingredient.id} style={[commonStyles.listItem, { paddingHorizontal: 0 }]}>
              <Text style={[commonStyles.text, { flex: 1 }]}>
                {ingredient.name}
              </Text>
              <Text style={[commonStyles.textSecondary]}>
                {ingredient.quantity} {ingredient.unit}
              </Text>
            </View>
          ))}
        </ScrollView>

        <TouchableOpacity
          style={{
            backgroundColor: colors.primary,
            paddingVertical: 12,
            borderRadius: 8,
            alignItems: 'center',
            marginTop: 20,
          }}
          onPress={() => {
            setShowMealDetails(false);
            router.push('/meal-planning');
          }}
        >
          <Text style={{
            color: colors.background,
            fontSize: 16,
            fontWeight: '600',
          }}>
            Add to Meal Plan
          </Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <SafeAreaView style={commonStyles.container}>
      <View style={{ flexDirection: 'row', alignItems: 'center', padding: 20, borderBottomWidth: 1, borderBottomColor: colors.border }}>
        <TouchableOpacity onPress={() => router.back()} style={{ marginRight: 16 }}>
          <Icon name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[commonStyles.title, { marginBottom: 0, flex: 1 }]}>Browse Meals</Text>
        <TouchableOpacity onPress={handleCreateMeal}>
          <Icon name="add" size={24} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20 }}>
        <TouchableOpacity
          style={{
            backgroundColor: colors.primary,
            paddingVertical: 16,
            paddingHorizontal: 20,
            borderRadius: 12,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 24,
          }}
          onPress={handleCreateMeal}
        >
          <Icon name="add" size={20} color={colors.background} style={{ marginRight: 8 }} />
          <Text style={{
            color: colors.background,
            fontSize: 16,
            fontWeight: '600',
          }}>
            Create Your Own Meal
          </Text>
        </TouchableOpacity>

        <Text style={[commonStyles.textSecondary, { marginBottom: 20, textAlign: 'center' }]}>
          Tap on any meal to view details and ingredients
        </Text>
        
        {meals.map(renderMealCard)}
      </ScrollView>

      <SimpleBottomSheet
        isVisible={showMealDetails}
        onClose={() => setShowMealDetails(false)}
      >
        {renderMealDetails()}
      </SimpleBottomSheet>
    </SafeAreaView>
  );
}
