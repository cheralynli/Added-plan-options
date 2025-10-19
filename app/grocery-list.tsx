
import React, { useState } from 'react';
import { Text, View, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { commonStyles, colors } from '../styles/commonStyles';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import Icon from '../components/Icon';
import { useMealPlanning } from '../hooks/useMealPlanning';
import { INGREDIENT_CATEGORIES } from '../types';

export default function GroceryListScreen() {
  console.log('Rendering GroceryListScreen');
  
  const { groceryList, toggleGroceryItem, clearGroceryList } = useMealPlanning();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', ...INGREDIENT_CATEGORIES];

  const filteredItems = selectedCategory === 'All' 
    ? groceryList 
    : groceryList.filter(item => item.category === selectedCategory);

  const checkedCount = groceryList.filter(item => item.isChecked).length;
  const totalCount = groceryList.length;

  const handleClearList = () => {
    if (groceryList.length === 0) return;
    
    Alert.alert(
      'Clear Grocery List',
      'Are you sure you want to clear your entire grocery list?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Clear', 
          style: 'destructive',
          onPress: clearGroceryList
        }
      ]
    );
  };

  const renderCategoryFilter = () => (
    <ScrollView 
      horizontal 
      showsHorizontalScrollIndicator={false}
      style={{ marginBottom: 20 }}
      contentContainerStyle={{ paddingHorizontal: 20 }}
    >
      {categories.map(category => (
        <TouchableOpacity
          key={category}
          style={{
            paddingHorizontal: 16,
            paddingVertical: 8,
            marginRight: 12,
            borderRadius: 20,
            backgroundColor: selectedCategory === category ? colors.primary : colors.backgroundAlt,
            borderWidth: 1,
            borderColor: selectedCategory === category ? colors.primary : colors.border,
          }}
          onPress={() => setSelectedCategory(category)}
        >
          <Text style={{
            color: selectedCategory === category ? colors.background : colors.text,
            fontSize: 14,
            fontWeight: '500'
          }}>
            {category}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );

  const renderGroceryItem = (item: any) => (
    <TouchableOpacity
      key={item.id}
      style={[
        commonStyles.listItem,
        { 
          backgroundColor: item.isChecked ? colors.backgroundAlt : colors.background,
          opacity: item.isChecked ? 0.7 : 1 
        }
      ]}
      onPress={() => toggleGroceryItem(item.id)}
    >
      <View style={{ 
        width: 24, 
        height: 24, 
        borderRadius: 12, 
        borderWidth: 2,
        borderColor: item.isChecked ? colors.primary : colors.border,
        backgroundColor: item.isChecked ? colors.primary : colors.background,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12
      }}>
        {item.isChecked && (
          <Icon name="checkmark" size={16} color={colors.background} />
        )}
      </View>
      
      <View style={{ flex: 1 }}>
        <Text style={[
          commonStyles.text, 
          { 
            marginBottom: 2,
            textDecorationLine: item.isChecked ? 'line-through' : 'none',
            fontWeight: '500'
          }
        ]}>
          {item.name}
        </Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Text style={[commonStyles.textSecondary, { fontSize: 12 }]}>
            {item.quantity} {item.unit} • {item.category}
          </Text>
          <Text style={[commonStyles.textSecondary, { fontSize: 12 }]}>
            From: {item.fromMeals.join(', ')}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={commonStyles.container}>
      <View style={{ flexDirection: 'row', alignItems: 'center', padding: 20, borderBottomWidth: 1, borderBottomColor: colors.border }}>
        <TouchableOpacity onPress={() => router.back()} style={{ marginRight: 16 }}>
          <Icon name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <View style={{ flex: 1 }}>
          <Text style={[commonStyles.title, { marginBottom: 0 }]}>Grocery List</Text>
          {totalCount > 0 && (
            <Text style={[commonStyles.textSecondary, { fontSize: 12 }]}>
              {checkedCount} of {totalCount} items checked
            </Text>
          )}
        </View>
        {totalCount > 0 && (
          <TouchableOpacity onPress={handleClearList}>
            <Icon name="trash-outline" size={24} color={colors.error} />
          </TouchableOpacity>
        )}
      </View>

      {totalCount === 0 ? (
        <View style={[commonStyles.content, { justifyContent: 'center' }]}>
          <Icon name="list-outline" size={64} color={colors.border} style={{ marginBottom: 20 }} />
          <Text style={[commonStyles.subtitle, { marginBottom: 8 }]}>No Items Yet</Text>
          <Text style={[commonStyles.textSecondary, { textAlign: 'center', marginBottom: 30 }]}>
            Add meals to your meal plan to automatically generate your grocery list
          </Text>
          <TouchableOpacity
            style={{
              backgroundColor: colors.primary,
              paddingHorizontal: 24,
              paddingVertical: 12,
              borderRadius: 8,
            }}
            onPress={() => router.push('/meal-planning')}
          >
            <Text style={{
              color: colors.background,
              fontSize: 16,
              fontWeight: '600',
            }}>
              Plan Meals
            </Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={{ flex: 1 }}>
          {renderCategoryFilter()}
          
          <ScrollView style={{ flex: 1 }}>
            {filteredItems.length === 0 ? (
              <View style={{ padding: 40, alignItems: 'center' }}>
                <Text style={[commonStyles.textSecondary, { textAlign: 'center' }]}>
                  No items in {selectedCategory} category
                </Text>
              </View>
            ) : (
              filteredItems.map(renderGroceryItem)
            )}
          </ScrollView>
        </View>
      )}
    </SafeAreaView>
  );
}
