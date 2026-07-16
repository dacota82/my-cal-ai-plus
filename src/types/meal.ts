import type { FoodCatalogRecord } from './food'
import type { CalculatedNutrition, NutritionSource } from './nutrition'

/** In-memory Manual Entry draft — not persisted. */
export type ManualEntryDraft = {
  foodId: string | null
  intakeGramsInput: string
}

/** Preview before explicit user confirmation. Not stored in meal list. */
export type ManualEntryPreview = {
  food: FoodCatalogRecord
  calculated: CalculatedNutrition
  nutritionSource: NutritionSource
  isDemo: boolean
}

/**
 * User-confirmed meal snapshot stored in application memory only.
 * Nutrition values are calculator results at confirm time.
 */
export type ConfirmedMeal = {
  id: string
  foodId: string
  foodName: string
  confirmedGrams: number
  caloriesKcal: number
  proteinG: number
  carbohydratesG: number
  fatG: number
  nutritionSource: NutritionSource
  sourceName: string
  isDemo: boolean
  createdAt: string
}

export type MealTotals = {
  caloriesKcal: number
  proteinG: number
  carbohydratesG: number
  fatG: number
  mealCount: number
}
