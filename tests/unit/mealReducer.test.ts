import { describe, expect, it } from 'vitest'
import {
  initialMealState,
  mealReducer,
  type MealAction,
} from '../../src/state/mealReducer'
import type { ConfirmedMeal } from '../../src/types/meal'

const sampleMeal: ConfirmedMeal = {
  id: 'meal-1',
  foodId: 'demo-white-rice',
  foodName: '흰쌀밥',
  confirmedGrams: 100,
  caloriesKcal: 130,
  proteinG: 2.5,
  carbohydratesG: 28,
  fatG: 0.3,
  nutritionSource: 'local_catalog',
  sourceName: 'Demo Seed (unverified)',
  isDemo: true,
  createdAt: '2026-07-15T10:00:00.000Z',
}

describe('mealReducer', () => {
  it('adds one meal with meals/add', () => {
    const next = mealReducer(initialMealState, {
      type: 'meals/add',
      meal: sampleMeal,
    })
    expect(next.meals).toHaveLength(1)
    expect(next.meals[0]).toEqual(sampleMeal)
  })

  it('appends meals in insertion order on consecutive adds', () => {
    const second: ConfirmedMeal = {
      ...sampleMeal,
      id: 'meal-2',
      foodName: '바나나',
    }
    const afterFirst = mealReducer(initialMealState, {
      type: 'meals/add',
      meal: sampleMeal,
    })
    const afterSecond = mealReducer(afterFirst, {
      type: 'meals/add',
      meal: second,
    })
    expect(afterSecond.meals.map((m) => m.id)).toEqual(['meal-1', 'meal-2'])
  })

  it('leaves state unchanged for unknown actions', () => {
    const state = mealReducer(initialMealState, {
      type: 'meals/add',
      meal: sampleMeal,
    })
    const unknown = { type: 'meals/not-a-real-action' } as unknown as MealAction
    expect(mealReducer(state, unknown)).toBe(state)
  })
})
