
import React from 'react';
import { Text, View, TouchableOpacity, ScrollView } from 'react-native';
import { commonStyles, colors } from '../styles/commonStyles';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import Icon from '../components/Icon';

export default function HomeScreen() {
  console.log('Rendering HomeScreen');

  const navigateToMealPlanning = () => {
    console.log('Navigating to meal planning');
    router.push('/meal-planning');
  };

  const navigateToGroceryList = () => {
    console.log('Navigating to grocery list');
    router.push('/grocery-list');
  };

  const navigateToMeals = () => {
    console.log('Navigating to meals');
    router.push('/meals');
  };

  return (
    <SafeAreaView style={commonStyles.container}>
      <ScrollView style={{ flex: 1, width: '100%' }} contentContainerStyle={{ flexGrow: 1 }}>
        <View style={[commonStyles.content, { justifyContent: 'flex-start', paddingTop: 40 }]}>
          <Text style={commonStyles.title}>Meal Planner</Text>
          <Text style={[commonStyles.textSecondary, { textAlign: 'center', marginBottom: 40 }]}>
            Plan your meals and generate grocery lists automatically
          </Text>

          <View style={{ width: '100%', gap: 20 }}>
            <TouchableOpacity
              style={[commonStyles.card, { alignItems: 'center', paddingVertical: 24 }]}
              onPress={navigateToMealPlanning}
            >
              <Icon name="calendar-outline" size={32} color={colors.primary} />
              <Text style={[commonStyles.subtitle, { marginTop: 12, marginBottom: 8 }]}>
                Meal Planning
              </Text>
              <Text style={[commonStyles.textSecondary, { textAlign: 'center' }]}>
                Plan your meals for the week
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[commonStyles.card, { alignItems: 'center', paddingVertical: 24 }]}
              onPress={navigateToGroceryList}
            >
              <Icon name="list-outline" size={32} color={colors.primary} />
              <Text style={[commonStyles.subtitle, { marginTop: 12, marginBottom: 8 }]}>
                Grocery List
              </Text>
              <Text style={[commonStyles.textSecondary, { textAlign: 'center' }]}>
                View your auto-generated shopping list
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[commonStyles.card, { alignItems: 'center', paddingVertical: 24 }]}
              onPress={navigateToMeals}
            >
              <Icon name="restaurant-outline" size={32} color={colors.primary} />
              <Text style={[commonStyles.subtitle, { marginTop: 12, marginBottom: 8 }]}>
                Browse Meals
              </Text>
              <Text style={[commonStyles.textSecondary, { textAlign: 'center' }]}>
                Explore available meals and recipes
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
