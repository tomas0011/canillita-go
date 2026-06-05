import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Dashboard from './pages/Dashboard'
import Products from './pages/Products'
import Suppliers from './pages/Suppliers'
import Receptions from './pages/Receptions'
import ReceptionNew from './pages/ReceptionNew'
import ReceptionDetail from './pages/ReceptionDetail'
import Reconciliations from './pages/Reconciliations'
import ReconciliationDetail from './pages/ReconciliationDetail'

function NotFound() {
  return (
    <div className="flex h-96 items-center justify-center">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">404</h2>
        <p className="mt-1 text-gray-500 dark:text-gray-400">Página no encontrada</p>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="products" element={<Products />} />
        <Route path="suppliers" element={<Suppliers />} />
        <Route path="receptions" element={<Receptions />} />
        <Route path="receptions/new" element={<ReceptionNew />} />
        <Route path="receptions/:id" element={<ReceptionDetail />} />
        <Route path="reconciliations" element={<Reconciliations />} />
        <Route path="reconciliations/:id" element={<ReconciliationDetail />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
