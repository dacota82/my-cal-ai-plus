import type { FoodCatalogRecord } from './food'
import type { CalculatedNutrition, NutritionSource } from './nutrition'

/** In-memory Manual Entry draft — not persisted. */
export type ManualEntryDraft = {
  foodId: string | null
  intakeGramsInput: string
}

export type ManualEntryPreview = {
  food: FoodCatalogRecord
  calculated: CalculatedNutrition
  nutritionSource: NutritionSource
  isDemo: boolean
}
