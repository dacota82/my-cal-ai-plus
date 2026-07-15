import { describe, expect, it } from 'vitest'
import {
  calculateNutrition,
  MAX_INTAKE_GRAMS,
  validateIntakeGrams,
} from '../../src/services/nutritionCalculator'
import type { NutritionPer100g } from '../../src/types/nutrition'

const sample: NutritionPer100g = {
  caloriesKcalPer100g: 100,
  proteinGPer100g: 10,
  carbohydratesGPer100g: 20,
  fatGPer100g: 5,
}

describe('calculateNutrition', () => {
  it('returns baseline values for 100g', () => {
    const result = calculateNutrition(sample, 100)
    expect(result.ok).toBe(true)
    if (!result.ok) return
    expect(result.nutrition).toEqual({
      intakeGrams: 100,
      caloriesKcal: 100,
      proteinG: 10,
      carbohydratesG: 20,
      fatG: 5,
    })
  })

  it('returns half values for 50g', () => {
    const result = calculateNutrition(sample, 50)
    expect(result.ok).toBe(true)
    if (!result.ok) return
    expect(result.nutrition).toEqual({
      intakeGrams: 50,
      caloriesKcal: 50,
      proteinG: 5,
      carbohydratesG: 10,
      fatG: 2.5,
    })
  })

  it('returns 2.5x values for 250g', () => {
    const result = calculateNutrition(sample, 250)
    expect(result.ok).toBe(true)
    if (!result.ok) return
    expect(result.nutrition).toEqual({
      intakeGrams: 250,
      caloriesKcal: 250,
      proteinG: 25,
      carbohydratesG: 50,
      fatG: 12.5,
    })
  })

  it('handles decimal gram input with 1-decimal rounding', () => {
    const result = calculateNutrition(sample, 33.3)
    expect(result.ok).toBe(true)
    if (!result.ok) return
    expect(result.nutrition.intakeGrams).toBe(33.3)
    expect(result.nutrition.caloriesKcal).toBe(33.3)
    expect(result.nutrition.proteinG).toBe(3.3)
    expect(result.nutrition.carbohydratesG).toBe(6.7)
    expect(result.nutrition.fatG).toBe(1.7)
  })

  it('rejects 0g', () => {
    expect(calculateNutrition(sample, 0)).toEqual({ ok: false, error: 'zero' })
  })

  it('rejects negative grams', () => {
    expect(calculateNutrition(sample, -10)).toEqual({ ok: false, error: 'negative' })
  })

  it('rejects NaN', () => {
    expect(calculateNutrition(sample, Number.NaN)).toEqual({
      ok: false,
      error: 'not_a_number',
    })
  })

  it('rejects values above MAX_INTAKE_GRAMS', () => {
    expect(calculateNutrition(sample, MAX_INTAKE_GRAMS + 1)).toEqual({
      ok: false,
      error: 'exceeds_max',
    })
  })
})

describe('validateIntakeGrams', () => {
  it('rejects empty, zero, negative, NaN text, and over max', () => {
    expect(validateIntakeGrams('')).toEqual({ ok: false, error: 'empty' })
    expect(validateIntakeGrams('0')).toEqual({ ok: false, error: 'zero' })
    expect(validateIntakeGrams('-1')).toEqual({ ok: false, error: 'negative' })
    expect(validateIntakeGrams('abc')).toEqual({ ok: false, error: 'not_a_number' })
    expect(validateIntakeGrams(String(MAX_INTAKE_GRAMS + 1))).toEqual({
      ok: false,
      error: 'exceeds_max',
    })
  })
})
