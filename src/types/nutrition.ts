export type NutritionSource =
  | 'local_catalog'
  | 'usda'
  | 'open_food_facts'
  | 'korean_food_database'
  | 'user_recipe'
  | 'manual'

export type NutritionPer100g = {
  caloriesKcalPer100g: number
  proteinGPer100g: number
  carbohydratesGPer100g: number
  fatGPer100g: number
}

export type CalculatedNutrition = {
  caloriesKcal: number
  proteinG: number
  carbohydratesG: number
  fatG: number
  intakeGrams: number
}
