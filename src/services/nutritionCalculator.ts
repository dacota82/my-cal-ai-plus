import type { CalculatedNutrition, NutritionPer100g } from '../types/nutrition'

/** Maximum intake weight accepted by Manual Entry (grams). */
export const MAX_INTAKE_GRAMS = 5000

/** Minimum positive intake weight (grams). Zero is rejected. */
export const MIN_INTAKE_GRAMS = 0.1

/**
 * Rounding: each nutrient is rounded to 1 decimal place
 * using half-up via Math.round(value * 10) / 10.
 */
export const NUTRITION_DECIMAL_PLACES = 1

export type IntakeGramsValidationError =
  | 'empty'
  | 'not_a_number'
  | 'not_positive'
  | 'zero'
  | 'negative'
  | 'exceeds_max'

export type IntakeGramsValidationResult =
  | { ok: true; grams: number }
  | { ok: false; error: IntakeGramsValidationError }

export type CalculateNutritionResult =
  | { ok: true; nutrition: CalculatedNutrition }
  | { ok: false; error: IntakeGramsValidationError }

/** Shared half-up rounding to NUTRITION_DECIMAL_PLACES. */
export function roundNutritionValue(value: number): number {
  const factor = 10 ** NUTRITION_DECIMAL_PLACES
  return Math.round(value * factor) / factor
}

/**
 * Validate raw intake grams text from the form.
 * Rejects empty, NaN, non-finite, <= 0, and values above MAX_INTAKE_GRAMS.
 */
export function validateIntakeGrams(rawInput: string): IntakeGramsValidationResult {
  const trimmed = rawInput.trim()
  if (trimmed.length === 0) {
    return { ok: false, error: 'empty' }
  }

  const grams = Number(trimmed)
  if (!Number.isFinite(grams)) {
    return { ok: false, error: 'not_a_number' }
  }
  if (Number.isNaN(grams)) {
    return { ok: false, error: 'not_a_number' }
  }
  if (grams < 0) {
    return { ok: false, error: 'negative' }
  }
  if (grams === 0) {
    return { ok: false, error: 'zero' }
  }
  if (grams < MIN_INTAKE_GRAMS) {
    return { ok: false, error: 'not_positive' }
  }
  if (grams > MAX_INTAKE_GRAMS) {
    return { ok: false, error: 'exceeds_max' }
  }

  return { ok: true, grams }
}

/**
 * Pure nutrition calculator.
 * intake = per100g * grams / 100
 * Does not use AI-provided calorie values.
 */
export function calculateNutrition(
  per100g: NutritionPer100g,
  grams: number,
): CalculateNutritionResult {
  if (!Number.isFinite(grams) || Number.isNaN(grams)) {
    return { ok: false, error: 'not_a_number' }
  }
  if (grams < 0) {
    return { ok: false, error: 'negative' }
  }
  if (grams === 0) {
    return { ok: false, error: 'zero' }
  }
  if (grams < MIN_INTAKE_GRAMS) {
    return { ok: false, error: 'not_positive' }
  }
  if (grams > MAX_INTAKE_GRAMS) {
    return { ok: false, error: 'exceeds_max' }
  }

  const scale = grams / 100

  return {
    ok: true,
    nutrition: {
      intakeGrams: grams,
      caloriesKcal: roundNutritionValue(per100g.caloriesKcalPer100g * scale),
      proteinG: roundNutritionValue(per100g.proteinGPer100g * scale),
      carbohydratesG: roundNutritionValue(per100g.carbohydratesGPer100g * scale),
      fatG: roundNutritionValue(per100g.fatGPer100g * scale),
    },
  }
}

export function intakeErrorMessage(error: IntakeGramsValidationError): string {
  switch (error) {
    case 'empty':
      return '섭취 중량을 입력해 주세요.'
    case 'not_a_number':
      return '숫자만 입력할 수 있습니다.'
    case 'zero':
      return '0g은 입력할 수 없습니다.'
    case 'negative':
      return '음수 중량은 입력할 수 없습니다.'
    case 'not_positive':
      return `섭취 중량은 ${MIN_INTAKE_GRAMS}g 이상이어야 합니다.`
    case 'exceeds_max':
      return `섭취 중량은 ${MAX_INTAKE_GRAMS}g 이하여야 합니다.`
    default: {
      const _exhaustive: never = error
      return _exhaustive
    }
  }
}
