import type { NutritionPer100g, NutritionSource } from './nutrition'

export type FoodCatalogRecord = {
  id: string
  displayNameKo: string
  normalizedName: string
  servingDescription: string
  caloriesKcalPer100g: number
  proteinGPer100g: number
  carbohydratesGPer100g: number
  fatGPer100g: number
  sourceName: string
  sourceReference: string
  source: NutritionSource
  isDemo: boolean
}

export function toNutritionPer100g(food: FoodCatalogRecord): NutritionPer100g {
  return {
    caloriesKcalPer100g: food.caloriesKcalPer100g,
    proteinGPer100g: food.proteinGPer100g,
    carbohydratesGPer100g: food.carbohydratesGPer100g,
    fatGPer100g: food.fatGPer100g,
  }
}
