import { AppRoutes } from './routes/AppRoutes'
import { AppShell } from './components/common/AppShell'
import { MealProvider } from './context/MealContext'

function App() {
  return (
    <MealProvider>
      <AppShell>
        <AppRoutes />
      </AppShell>
    </MealProvider>
  )
}

export default App
