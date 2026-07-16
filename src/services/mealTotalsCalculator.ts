import type { ConfirmedMeal, MealTotals } from '../types/meal'
import { roundNutritionValue } from './nutritionCalculator'

/** Local calendar date key YYYY-MM-DD. */
export function toLocalDateKey(dateInput: string | Date): string {
  const date = typeof dateInput === 'string' ? new Date(dateInput) : dateInput
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

/** Date filtering only — does not calculate totals. */
export function filterMealsByLocalDate(
  meals: readonly ConfirmedMeal[],
  localDateKey: string,
): ConfirmedMeal[] {
  return meals.filter((meal) => toLocalDateKey(meal.createdAt) === localDateKey)
}

/**
 * Sum macros for the given meals.
 * Empty list → zeros. Rounding matches nutritionCalculator (1 decimal).
 */
export function calculateMealTotals(meals: readonly ConfirmedMeal[]): MealTotals {
  if (meals.length === 0) {
    return {
      caloriesKcal: 0,
      proteinG: 0,
      carbohydratesG: 0,
      fatG: 0,
      mealCount: 0,
    }
  }

  let caloriesKcal = 0
  let proteinG = 0
  let carbohydratesG = 0
  let fatG = 0

  for (const meal of meals) {
    caloriesKcal += meal.caloriesKcal
    proteinG += meal.proteinG
    carbohydratesG += meal.carbohydratesG
    fatG += meal.fatG
  }

  return {
    caloriesKcal: roundNutritionValue(caloriesKcal),
    proteinG: roundNutritionValue(proteinG),
    carbohydratesG: roundNutritionValue(carbohydratesG),
    fatG: roundNutritionValue(fatG),
    mealCount: meals.length,
  }
}

export function calculateTodayMealTotals(
  meals: readonly ConfirmedMeal[],
  now: Date = new Date(),
): MealTotals {
  const todayKey = toLocalDateKey(now)
  return calculateMealTotals(filterMealsByLocalDate(meals, todayKey))
}
