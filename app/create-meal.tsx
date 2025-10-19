
import React, { useState } from 'react';
import { Text, View, TouchableOpacity, ScrollView, TextInput, Alert } from 'react-native';
import { commonStyles, colors } from '../styles/commonStyles';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import Icon from '../components/Icon';
import { useMealPlanning } from '../hooks/useMealPlanning';
import { Ingredient, INGREDIENT_CATEGORIES } from '../types';
import SimpleBottomSheet from '../components/BottomSheet';

interface IngredientForm {
  name: string;
  quantity: string;
  unit: string;
  category: string;
}

export default function CreateMealScreen() {
  console.log('Rendering CreateMealScreen');
  
  const { addMeal } = useMealPlanning();
  const [mealName, setMealName] = useState('');
  const [description, setDescription] = useState('');
  const [servings, setServings] = useState('4');
  const [prepTime, setPrepTime] = useState('');
  const [cookTime, setCookTime] = useState('');
  const [ingredients, setIngredients] = useState<IngredientForm[]>([
    { name: '', quantity: '', unit: '', category: 'Other' }
  ]);
  
  const [showUnitPicker, setShowUnitPicker] = useState(false);
  const [showCategoryPicker, setShowCategoryPicker] = useState(false);
  const [selectedIngredientIndex, setSelectedIngredientIndex] = useState(0);

  const commonUnits = [
    'cups', 'tbsp', 'tsp', 'oz', 'lbs', 'g', 'kg', 'ml', 'l', 
    'pieces', 'slices', 'cloves', 'bunches', 'cans', 'packages'
  ];

  const addIngredient = () => {
    console.log('Adding new ingredient');
    setIngredients([...ingredients, { name: '', quantity: '', unit: '', category: 'Other' }]);
  };

  const removeIngredient = (index: number) => {
    console.log('Removing ingredient at index:', index);
    if (ingredients.length > 1) {
      setIngredients(ingredients.filter((_, i) => i !== index));
    }
  };

  const updateIngredient = (index: number, field: keyof IngredientForm, value: string) => {
    console.log('Updating ingredient:', { index, field, value });
    const updated = [...ingredients];
    updated[index] = { ...updated[index], [field]: value };
    setIngredients(updated);
  };

  const validateForm = (): boolean => {
    if (!mealName.trim()) {
      Alert.alert('Error', 'Please enter a meal name');
      return false;
    }

    if (!servings || isNaN(Number(servings)) || Number(servings) <= 0) {
      Alert.alert('Error', 'Please enter a valid number of servings');
      return false;
    }

    const validIngredients = ingredients.filter(ing => 
      ing.name.trim() && ing.quantity.trim() && ing.unit.trim()
    );

    if (validIngredients.length === 0) {
      Alert.alert('Error', 'Please add at least one complete ingredient');
      return false;
    }

    return true;
  };

  const handleSaveMeal = () => {
    console.log('Attempting to save meal');
    
    if (!validateForm()) {
      return;
    }

    const validIngredients: Ingredient[] = ingredients
      .filter(ing => ing.name.trim() && ing.quantity.trim() && ing.unit.trim())
      .map((ing, index) => ({
        id: `ingredient-${Date.now()}-${index}`,
        name: ing.name.trim(),
        quantity: Number(ing.quantity),
        unit: ing.unit.trim(),
        category: ing.category
      }));

    const newMeal = {
      id: `meal-${Date.now()}`,
      name: mealName.trim(),
      description: description.trim() || undefined,
      ingredients: validIngredients,
      servings: Number(servings),
      prepTime: prepTime ? Number(prepTime) : undefined,
      cookTime: cookTime ? Number(cookTime) : undefined,
    };

    console.log('Saving new meal:', newMeal);
    addMeal(newMeal);
    
    Alert.alert(
      'Success',
      'Your meal has been created successfully!',
      [
        {
          text: 'OK',
          onPress: () => router.back()
        }
      ]
    );
  };

  const renderIngredientForm = (ingredient: IngredientForm, index: number) => (
    <View key={index} style={[commonStyles.card, { marginBottom: 16 }]}>
      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
        <Text style={[commonStyles.subtitle, { flex: 1, marginBottom: 0 }]}>
          Ingredient {index + 1}
        </Text>
        {ingredients.length > 1 && (
          <TouchableOpacity onPress={() => removeIngredient(index)}>
            <Icon name="trash-outline" size={20} color={colors.error} />
          </TouchableOpacity>
        )}
      </View>

      <TextInput
        style={[commonStyles.input, { marginBottom: 12 }]}
        placeholder="Ingredient name (e.g., Chicken breast)"
        value={ingredient.name}
        onChangeText={(text) => updateIngredient(index, 'name', text)}
        placeholderTextColor={colors.textSecondary}
      />

      <View style={{ flexDirection: 'row', marginBottom: 12 }}>
        <TextInput
          style={[commonStyles.input, { flex: 1, marginRight: 8 }]}
          placeholder="Quantity"
          value={ingredient.quantity}
          onChangeText={(text) => updateIngredient(index, 'quantity', text)}
          keyboardType="numeric"
          placeholderTextColor={colors.textSecondary}
        />
        
        <TouchableOpacity
          style={[commonStyles.input, { flex: 1, justifyContent: 'center' }]}
          onPress={() => {
            setSelectedIngredientIndex(index);
            setShowUnitPicker(true);
          }}
        >
          <Text style={[commonStyles.text, ingredient.unit ? {} : { color: colors.textSecondary }]}>
            {ingredient.unit || 'Select unit'}
          </Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={[commonStyles.input, { justifyContent: 'center' }]}
        onPress={() => {
          setSelectedIngredientIndex(index);
          setShowCategoryPicker(true);
        }}
      >
        <Text style={[commonStyles.text]}>
          {ingredient.category}
        </Text>
      </TouchableOpacity>
    </View>
  );

  const renderUnitPicker = () => (
    <View style={{ padding: 20 }}>
      <Text style={[commonStyles.title, { marginBottom: 20 }]}>Select Unit</Text>
      <ScrollView style={{ maxHeight: 300 }}>
        {commonUnits.map((unit) => (
          <TouchableOpacity
            key={unit}
            style={[commonStyles.listItem]}
            onPress={() => {
              updateIngredient(selectedIngredientIndex, 'unit', unit);
              setShowUnitPicker(false);
            }}
          >
            <Text style={[commonStyles.text]}>{unit}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );

  const renderCategoryPicker = () => (
    <View style={{ padding: 20 }}>
      <Text style={[commonStyles.title, { marginBottom: 20 }]}>Select Category</Text>
      <ScrollView style={{ maxHeight: 300 }}>
        {INGREDIENT_CATEGORIES.map((category) => (
          <TouchableOpacity
            key={category}
            style={[commonStyles.listItem]}
            onPress={() => {
              updateIngredient(selectedIngredientIndex, 'category', category);
              setShowCategoryPicker(false);
            }}
          >
            <Text style={[commonStyles.text]}>{category}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );

  return (
    <SafeAreaView style={commonStyles.container}>
      <View style={{ flexDirection: 'row', alignItems: 'center', padding: 20, borderBottomWidth: 1, borderBottomColor: colors.border }}>
        <TouchableOpacity onPress={() => router.back()} style={{ marginRight: 16 }}>
          <Icon name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[commonStyles.title, { marginBottom: 0, flex: 1 }]}>Create Meal</Text>
        <TouchableOpacity onPress={handleSaveMeal}>
          <Text style={[commonStyles.text, { color: colors.primary, fontWeight: '600' }]}>
            Save
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20 }}>
        <View style={[commonStyles.card, { marginBottom: 24 }]}>
          <Text style={[commonStyles.subtitle, { marginBottom: 12 }]}>Meal Details</Text>
          
          <TextInput
            style={[commonStyles.input, { marginBottom: 12 }]}
            placeholder="Meal name (e.g., Grilled Chicken Salad)"
            value={mealName}
            onChangeText={setMealName}
            placeholderTextColor={colors.textSecondary}
          />

          <TextInput
            style={[commonStyles.input, { marginBottom: 12, height: 80 }]}
            placeholder="Description (optional)"
            value={description}
            onChangeText={setDescription}
            multiline
            textAlignVertical="top"
            placeholderTextColor={colors.textSecondary}
          />

          <View style={{ flexDirection: 'row', marginBottom: 12 }}>
            <View style={{ flex: 1, marginRight: 8 }}>
              <Text style={[commonStyles.text, { marginBottom: 4, fontSize: 12, color: colors.textSecondary }]}>
                Servings
              </Text>
              <TextInput
                style={[commonStyles.input]}
                placeholder="4"
                value={servings}
                onChangeText={setServings}
                keyboardType="numeric"
                placeholderTextColor={colors.textSecondary}
              />
            </View>
            
            <View style={{ flex: 1, marginRight: 8 }}>
              <Text style={[commonStyles.text, { marginBottom: 4, fontSize: 12, color: colors.textSecondary }]}>
                Prep Time (min)
              </Text>
              <TextInput
                style={[commonStyles.input]}
                placeholder="15"
                value={prepTime}
                onChangeText={setPrepTime}
                keyboardType="numeric"
                placeholderTextColor={colors.textSecondary}
              />
            </View>

            <View style={{ flex: 1 }}>
              <Text style={[commonStyles.text, { marginBottom: 4, fontSize: 12, color: colors.textSecondary }]}>
                Cook Time (min)
              </Text>
              <TextInput
                style={[commonStyles.input]}
                placeholder="20"
                value={cookTime}
                onChangeText={setCookTime}
                keyboardType="numeric"
                placeholderTextColor={colors.textSecondary}
              />
            </View>
          </View>
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 16 }}>
          <Text style={[commonStyles.subtitle, { flex: 1, marginBottom: 0 }]}>Ingredients</Text>
          <TouchableOpacity onPress={addIngredient}>
            <Icon name="add-circle-outline" size={24} color={colors.primary} />
          </TouchableOpacity>
        </View>

        {ingredients.map(renderIngredientForm)}

        <TouchableOpacity
          style={{
            backgroundColor: colors.primary,
            paddingVertical: 16,
            borderRadius: 12,
            alignItems: 'center',
            marginTop: 20,
          }}
          onPress={handleSaveMeal}
        >
          <Text style={{
            color: colors.background,
            fontSize: 16,
            fontWeight: '600',
          }}>
            Save Meal
          </Text>
        </TouchableOpacity>
      </ScrollView>

      <SimpleBottomSheet
        isVisible={showUnitPicker}
        onClose={() => setShowUnitPicker(false)}
      >
        {renderUnitPicker()}
      </SimpleBottomSheet>

      <SimpleBottomSheet
        isVisible={showCategoryPicker}
        onClose={() => setShowCategoryPicker(false)}
      >
        {renderCategoryPicker()}
      </SimpleBottomSheet>
    </SafeAreaView>
  );
}
