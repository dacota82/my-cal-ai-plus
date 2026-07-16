import { useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useMealContext } from '../../context/MealContext'
import { findFoodById, localFoodCatalog } from '../../data/localFoodCatalog'
import {
  calculateNutrition,
  intakeErrorMessage,
  MAX_INTAKE_GRAMS,
  validateIntakeGrams,
} from '../../services/nutritionCalculator'
import { toNutritionPer100g } from '../../types/food'
import type { ManualEntryDraft } from '../../types/meal'

const DEMO_WARNING =
  '데모 영양 데이터 — 실제 서비스 적용 전 검증 필요'

const fieldClassName =
  'mt-1 w-full min-h-11 rounded-md border border-stone-300 bg-white px-3 text-base text-stone-900 outline-none focus:border-stone-600'

const labelClassName = 'block text-sm font-medium text-stone-800'

export function ManualEntryForm() {
  const navigate = useNavigate()
  const { addMeal } = useMealContext()
  const isSubmittingRef = useRef(false)
  const [draft, setDraft] = useState<ManualEntryDraft>({
    foodId: null,
    intakeGramsInput: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const selectedFood = draft.foodId ? findFoodById(draft.foodId) : undefined
  const gramsValidation = validateIntakeGrams(draft.intakeGramsInput)

  const calculation = useMemo(() => {
    if (!selectedFood) {
      return null
    }
    const parsed = validateIntakeGrams(draft.intakeGramsInput)
    if (!parsed.ok) {
      return null
    }
    return calculateNutrition(toNutritionPer100g(selectedFood), parsed.grams)
  }, [selectedFood, draft.intakeGramsInput])

  const canConfirm =
    Boolean(selectedFood) && calculation?.ok === true && !isSubmitting

  const foodError =
    draft.foodId === null && draft.intakeGramsInput.trim().length > 0
      ? 'Catalog에서 음식을 선택해 주세요.'
      : null

  const gramsError =
    draft.intakeGramsInput.trim().length > 0 && !gramsValidation.ok
      ? intakeErrorMessage(gramsValidation.error)
      : null

  function handleReset() {
    setDraft({ foodId: null, intakeGramsInput: '' })
  }

  function handleConfirm() {
    if (!canConfirm || !selectedFood || !calculation?.ok) {
      return
    }
    if (isSubmittingRef.current) {
      return
    }

    isSubmittingRef.current = true
    setIsSubmitting(true)

    addMeal({
      foodId: selectedFood.id,
      foodName: selectedFood.displayNameKo,
      confirmedGrams: calculation.nutrition.intakeGrams,
      caloriesKcal: calculation.nutrition.caloriesKcal,
      proteinG: calculation.nutrition.proteinG,
      carbohydratesG: calculation.nutrition.carbohydratesG,
      fatG: calculation.nutrition.fatG,
      nutritionSource: selectedFood.source,
      sourceName: selectedFood.sourceName,
      isDemo: selectedFood.isDemo,
    })

    navigate('/', {
      replace: false,
      state: { mealAddedFeedback: '식사 기록이 추가되었습니다.' },
    })
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
      <section
        aria-labelledby="manual-entry-form-title"
        className="rounded-lg border border-stone-300 bg-white p-4"
      >
        <h3 id="manual-entry-form-title" className="text-lg font-semibold text-stone-900">
          입력
        </h3>
        <p className="mt-1 text-sm text-stone-600">
          Catalog에서 음식을 고르고 섭취 중량(g)을 입력한 뒤 Preview를 확인하고, 명시적으로
          식사를 추가하세요. 자동 저장되지 않습니다.
        </p>

        <div className="mt-4 flex flex-col gap-4">
          <div>
            <label htmlFor="food-select" className={labelClassName}>
              음식 선택
            </label>
            <select
              id="food-select"
              className={fieldClassName}
              value={draft.foodId ?? ''}
              onChange={(event) => {
                const value = event.target.value
                setDraft((prev) => ({
                  ...prev,
                  foodId: value.length > 0 ? value : null,
                }))
              }}
            >
              <option value="">음식을 선택하세요</option>
              {localFoodCatalog.map((food) => (
                <option key={food.id} value={food.id}>
                  {food.displayNameKo}
                  {food.isDemo ? ' (데모)' : ''}
                </option>
              ))}
            </select>
            {foodError ? (
              <p className="mt-2 text-sm text-red-700" role="alert">
                {foodError}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor="intake-grams" className={labelClassName}>
              섭취 중량 (g)
            </label>
            <input
              id="intake-grams"
              type="number"
              inputMode="decimal"
              min={0}
              max={MAX_INTAKE_GRAMS}
              step="any"
              placeholder="예: 100"
              className={fieldClassName}
              value={draft.intakeGramsInput}
              onChange={(event) => {
                setDraft((prev) => ({
                  ...prev,
                  intakeGramsInput: event.target.value,
                }))
              }}
            />
            <p className="mt-1 text-xs text-stone-500">
              허용 범위: 0초과 ~ {MAX_INTAKE_GRAMS}g
            </p>
            {gramsError ? (
              <p className="mt-2 text-sm text-red-700" role="alert">
                {gramsError}
              </p>
            ) : null}
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-11 flex-1 items-center justify-center rounded-md border border-stone-400 bg-stone-50 px-4 text-sm font-medium text-stone-800 hover:bg-stone-100"
            >
              입력 초기화
            </button>
            <button
              type="button"
              onClick={handleConfirm}
              disabled={!canConfirm}
              className={[
                'inline-flex min-h-11 flex-1 items-center justify-center rounded-md px-4 text-sm font-medium',
                canConfirm
                  ? 'bg-stone-800 text-white hover:bg-stone-700'
                  : 'cursor-not-allowed bg-stone-200 text-stone-500',
              ].join(' ')}
            >
              식사 추가
            </button>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="manual-entry-preview-title"
        className="rounded-lg border border-stone-300 bg-white p-4"
      >
        <h3 id="manual-entry-preview-title" className="text-lg font-semibold text-stone-900">
          결과 Preview
        </h3>

        {!selectedFood ? (
          <p className="mt-3 text-sm text-stone-600">음식을 선택하면 결과가 표시됩니다.</p>
        ) : (
          <div className="mt-3 flex flex-col gap-4">
            <div>
              <p className="text-base font-medium text-stone-900">{selectedFood.displayNameKo}</p>
              <p className="text-sm text-stone-600">{selectedFood.servingDescription}</p>
            </div>

            {selectedFood.isDemo ? (
              <p
                className="rounded-md border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-950"
                role="status"
              >
                {DEMO_WARNING}
              </p>
            ) : null}

            <div>
              <h4 className="text-sm font-semibold text-stone-800">100g 기준 영양정보</h4>
              <ul className="mt-2 grid grid-cols-2 gap-2 text-sm text-stone-800">
                <li>Calories: {selectedFood.caloriesKcalPer100g} kcal</li>
                <li>Protein: {selectedFood.proteinGPer100g} g</li>
                <li>Carbohydrates: {selectedFood.carbohydratesGPer100g} g</li>
                <li>Fat: {selectedFood.fatGPer100g} g</li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-stone-800">입력한 중량 기준 계산값</h4>
              {calculation?.ok ? (
                <ul className="mt-2 grid grid-cols-2 gap-2 text-sm text-stone-800">
                  <li>중량: {calculation.nutrition.intakeGrams} g</li>
                  <li>Calories: {calculation.nutrition.caloriesKcal} kcal</li>
                  <li>Protein: {calculation.nutrition.proteinG} g</li>
                  <li>Carbohydrates: {calculation.nutrition.carbohydratesG} g</li>
                  <li>Fat: {calculation.nutrition.fatG} g</li>
                </ul>
              ) : (
                <p className="mt-2 text-sm text-stone-600">
                  올바른 중량을 입력하면 계산값이 표시됩니다.
                </p>
              )}
            </div>

            <div className="border-t border-stone-200 pt-3 text-sm text-stone-700">
              <p>
                <span className="font-medium">Nutrition Source:</span>{' '}
                {selectedFood.sourceName}
              </p>
              <p>
                <span className="font-medium">Source Reference:</span>{' '}
                {selectedFood.sourceReference}
              </p>
              <p>
                <span className="font-medium">Source Type:</span> {selectedFood.source}
              </p>
              <p className="mt-2 text-xs text-stone-500">
                Preview만으로는 저장되지 않습니다. 「식사 추가」를 눌러야 기록됩니다.
              </p>
            </div>
          </div>
        )}
      </section>
    </div>
  )
}
