import {
  createContext,
  useContext,
  useMemo,
  useReducer,
  type ReactNode,
} from 'react'
import type { ConfirmedMeal } from '../types/meal'
import {
  createConfirmedMealId,
  initialMealState,
  mealReducer,
} from '../state/mealReducer'
import {
  calculateTodayMealTotals,
  filterMealsByLocalDate,
  toLocalDateKey,
} from '../services/mealTotalsCalculator'

type MealContextValue = {
  meals: ConfirmedMeal[]
  addMeal: (meal: Omit<ConfirmedMeal, 'id' | 'createdAt'> & {
    id?: string
    createdAt?: string
  }) => ConfirmedMeal
  getTodayMeals: (now?: Date) => ConfirmedMeal[]
}

const MealContext = createContext<MealContextValue | null>(null)

type MealProviderProps = {
  children: ReactNode
}

export function MealProvider({ children }: MealProviderProps) {
  const [state, dispatch] = useReducer(mealReducer, initialMealState)

  const value = useMemo<MealContextValue>(() => {
    return {
      meals: state.meals,
      addMeal: (input) => {
        const meal: ConfirmedMeal = {
          ...input,
          id: input.id ?? createConfirmedMealId(),
          createdAt: input.createdAt ?? new Date().toISOString(),
        }
        dispatch({ type: 'meals/add', meal })
        return meal
      },
      getTodayMeals: (now = new Date()) =>
        filterMealsByLocalDate(state.meals, toLocalDateKey(now)),
    }
  }, [state.meals])

  return <MealContext.Provider value={value}>{children}</MealContext.Provider>
}

export function useMealContext(): MealContextValue {
  const context = useContext(MealContext)
  if (!context) {
    throw new Error('useMealContext must be used within MealProvider')
  }
  return context
}

export function useTodayMealTotals(now: Date = new Date()) {
  const { meals } = useMealContext()
  return calculateTodayMealTotals(meals, now)
}
