import type { ConfirmedMeal } from '../types/meal'

export type MealState = {
  meals: ConfirmedMeal[]
}

export type MealAction =
  | { type: 'meals/add'; meal: ConfirmedMeal }
  | { type: 'meals/unknown-ignored' }

export const initialMealState: MealState = {
  meals: [],
}

/**
 * Pure meal reducer for in-memory confirmed meals.
 * Unknown actions leave state unchanged.
 */
export function mealReducer(state: MealState, action: MealAction): MealState {
  switch (action.type) {
    case 'meals/add':
      return {
        ...state,
        meals: [...state.meals, action.meal],
      }
    default:
      return state
  }
}

export function createConfirmedMealId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return `meal-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
}
