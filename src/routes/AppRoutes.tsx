import { Route, Routes } from 'react-router-dom'
import { DashboardPage } from '../pages/DashboardPage'
import { FoodScanPage } from '../pages/FoodScanPage'
import { ManualEntryPage } from '../pages/ManualEntryPage'
import { NotFoundPage } from '../pages/NotFoundPage'

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<DashboardPage />} />
      <Route path="/scan" element={<FoodScanPage />} />
      <Route path="/manual" element={<ManualEntryPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}
