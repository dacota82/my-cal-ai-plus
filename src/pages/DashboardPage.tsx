import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useMealContext } from '../context/MealContext'
import {
  calculateMealTotals,
  filterMealsByLocalDate,
  toLocalDateKey,
} from '../services/mealTotalsCalculator'
import type { ConfirmedMeal } from '../types/meal'

type DashboardLocationState = {
  mealAddedFeedback?: string
}

function formatTime(iso: string): string {
  const date = new Date(iso)
  return date.toLocaleString('ko-KR', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  })
}

function SummaryCard({
  label,
  value,
  unit,
}: {
  label: string
  value: number
  unit: string
}) {
  return (
    <div className="rounded-lg border border-stone-300 bg-white p-4">
      <p className="text-sm font-medium text-stone-600">{label}</p>
      <p className="mt-2 text-2xl font-semibold text-stone-900">
        {value}
        <span className="ml-1 text-sm font-medium text-stone-600">{unit}</span>
      </p>
    </div>
  )
}

function MealListItem({ meal }: { meal: ConfirmedMeal }) {
  return (
    <li className="rounded-lg border border-stone-300 bg-white p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="text-base font-semibold text-stone-900">{meal.foodName}</p>
          <p className="text-sm text-stone-600">{formatTime(meal.createdAt)}</p>
        </div>
        {meal.isDemo ? (
          <span className="rounded-md border border-amber-300 bg-amber-50 px-2 py-1 text-xs text-amber-950">
            데모 데이터
          </span>
        ) : null}
      </div>
      <ul className="mt-3 grid grid-cols-2 gap-2 text-sm text-stone-800 sm:grid-cols-3">
        <li>중량: {meal.confirmedGrams} g</li>
        <li>Calories: {meal.caloriesKcal} kcal</li>
        <li>Protein: {meal.proteinG} g</li>
        <li>Carbohydrates: {meal.carbohydratesG} g</li>
        <li>Fat: {meal.fatG} g</li>
        <li>Source: {meal.sourceName}</li>
      </ul>
      {meal.isDemo ? (
        <p className="mt-2 text-xs text-stone-500">미검증 영양 데이터</p>
      ) : null}
    </li>
  )
}

export function DashboardPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const { meals } = useMealContext()
  const [feedback, setFeedback] = useState<string | null>(null)

  const todayKey = toLocalDateKey(new Date())
  const todayMeals = useMemo(
    () => filterMealsByLocalDate(meals, todayKey),
    [meals, todayKey],
  )
  const totals = useMemo(() => calculateMealTotals(todayMeals), [todayMeals])

  useEffect(() => {
    const state = location.state as DashboardLocationState | null
    if (state?.mealAddedFeedback) {
      setFeedback(state.mealAddedFeedback)
      navigate('.', { replace: true, state: null })
    }
  }, [location.state, navigate])

  return (
    <section className="flex flex-col gap-6">
      <div>
        <h2 className="text-2xl font-semibold text-stone-900">Dashboard</h2>
        <p className="mt-1 text-base leading-relaxed text-stone-700">
          오늘 확정한 식사 기록의 합계입니다. 목표량·권장 섭취량은 표시하지 않습니다. 데이터는
          새로고침 시 초기화됩니다.
        </p>
      </div>

      {feedback ? (
        <p
          className="rounded-md border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm text-emerald-950"
          role="status"
          aria-live="polite"
        >
          {feedback}
        </p>
      ) : null}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard label="Calories" value={totals.caloriesKcal} unit="kcal" />
        <SummaryCard label="Protein" value={totals.proteinG} unit="g" />
        <SummaryCard label="Carbohydrates" value={totals.carbohydratesG} unit="g" />
        <SummaryCard label="Fat" value={totals.fatG} unit="g" />
      </div>

      <p className="text-sm text-stone-700">
        오늘 기록 수: <span className="font-semibold">{totals.mealCount}</span>
      </p>

      <div>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-lg font-semibold text-stone-900">오늘의 식사 기록</h3>
          <Link
            to="/manual"
            className="inline-flex min-h-11 items-center justify-center rounded-md bg-stone-800 px-4 text-sm font-medium text-white hover:bg-stone-700"
          >
            음식 직접 기록하기
          </Link>
        </div>

        {todayMeals.length === 0 ? (
          <div className="rounded-lg border border-dashed border-stone-400 bg-white px-4 py-8 text-center">
            <p className="text-base text-stone-700">아직 기록된 식사가 없습니다.</p>
            <Link
              to="/manual"
              className="mt-4 inline-flex min-h-11 items-center justify-center rounded-md border border-stone-400 bg-stone-50 px-4 text-sm font-medium text-stone-800 hover:bg-stone-100"
            >
              음식 직접 기록하기
            </Link>
          </div>
        ) : (
          <ul className="flex flex-col gap-3">
            {[...todayMeals].reverse().map((meal) => (
              <MealListItem key={meal.id} meal={meal} />
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
