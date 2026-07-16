import { describe, expect, it } from 'vitest'
import {
  calculateMealTotals,
  filterMealsByLocalDate,
  toLocalDateKey,
} from '../../src/services/mealTotalsCalculator'
import type { ConfirmedMeal } from '../../src/types/meal'

function meal(partial: Partial<ConfirmedMeal> & Pick<ConfirmedMeal, 'id' | 'createdAt'>): ConfirmedMeal {
  return {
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
    ...partial,
  }
}

describe('mealTotalsCalculator', () => {
  it('returns zeros for an empty meal list', () => {
    expect(calculateMealTotals([])).toEqual({
      caloriesKcal: 0,
      proteinG: 0,
      carbohydratesG: 0,
      fatG: 0,
      mealCount: 0,
    })
  })

  it('returns the same values for a single meal', () => {
    const one = meal({
      id: '1',
      createdAt: '2026-07-15T10:00:00.000Z',
      caloriesKcal: 130,
      proteinG: 2.5,
      carbohydratesG: 28,
      fatG: 0.3,
    })
    expect(calculateMealTotals([one])).toEqual({
      caloriesKcal: 130,
      proteinG: 2.5,
      carbohydratesG: 28,
      fatG: 0.3,
      mealCount: 1,
    })
  })

  it('sums macros across multiple meals', () => {
    const meals = [
      meal({
        id: '1',
        createdAt: '2026-07-15T10:00:00.000Z',
        caloriesKcal: 100,
        proteinG: 10,
        carbohydratesG: 20,
        fatG: 5,
      }),
      meal({
        id: '2',
        createdAt: '2026-07-15T11:00:00.000Z',
        caloriesKcal: 50,
        proteinG: 5,
        carbohydratesG: 10,
        fatG: 2.5,
      }),
    ]
    expect(calculateMealTotals(meals)).toEqual({
      caloriesKcal: 150,
      proteinG: 15,
      carbohydratesG: 30,
      fatG: 7.5,
      mealCount: 2,
    })
  })

  it('applies 1-decimal rounding to summed values', () => {
    const meals = [
      meal({
        id: '1',
        createdAt: '2026-07-15T10:00:00.000Z',
        caloriesKcal: 33.3,
        proteinG: 1.15,
        carbohydratesG: 2.25,
        fatG: 0.15,
      }),
      meal({
        id: '2',
        createdAt: '2026-07-15T11:00:00.000Z',
        caloriesKcal: 33.3,
        proteinG: 1.15,
        carbohydratesG: 2.25,
        fatG: 0.15,
      }),
    ]
    expect(calculateMealTotals(meals)).toEqual({
      caloriesKcal: 66.6,
      proteinG: 2.3,
      carbohydratesG: 4.5,
      fatG: 0.3,
      mealCount: 2,
    })
  })

  it('reports accurate mealCount', () => {
    const meals = [
      meal({ id: 'a', createdAt: '2026-07-15T01:00:00.000Z' }),
      meal({ id: 'b', createdAt: '2026-07-15T02:00:00.000Z' }),
      meal({ id: 'c', createdAt: '2026-07-15T03:00:00.000Z' }),
    ]
    expect(calculateMealTotals(meals).mealCount).toBe(3)
  })

  it('filters today meals by local date key', () => {
    const today = new Date(2026, 6, 15, 12, 0, 0)
    const todayKey = toLocalDateKey(today)
    const meals = [
      meal({ id: 'today-1', createdAt: new Date(2026, 6, 15, 8, 0, 0).toISOString() }),
      meal({ id: 'other', createdAt: new Date(2026, 6, 14, 8, 0, 0).toISOString() }),
      meal({ id: 'today-2', createdAt: new Date(2026, 6, 15, 20, 0, 0).toISOString() }),
    ]
    const filtered = filterMealsByLocalDate(meals, todayKey)
    expect(filtered.map((m) => m.id)).toEqual(['today-1', 'today-2'])
  })

  it('excludes meals from other local dates', () => {
    const key = toLocalDateKey(new Date(2026, 6, 15))
    const meals = [
      meal({ id: 'y', createdAt: new Date(2026, 6, 14, 23, 59, 0).toISOString() }),
      meal({ id: 't', createdAt: new Date(2026, 6, 15, 0, 1, 0).toISOString() }),
    ]
    expect(filterMealsByLocalDate(meals, key).map((m) => m.id)).toEqual(['t'])
  })
})
