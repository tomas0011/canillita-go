import { useState, useEffect, useMemo } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useReceptions } from '../hooks/useReceptions'
import { useReconciliations } from '../hooks/useReconciliations'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import CategoryTabs from '../components/reconciliation/CategoryTabs'
import ReconciliationTable from '../components/reconciliation/ReconciliationTable'
import type { ReconciliationRecord } from '../types'

export default function ReconciliationDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { receptions } = useReceptions()
  const { getByReception } = useReconciliations()
  const [recordsList, setRecordsList] = useState<ReconciliationRecord[]>([])
  const [activeCategory, setActiveCategory] = useState('all')
  const reception = receptions.find(r => r.id === id)

  useEffect(() => {
    if (id) setRecordsList(getByReception(id))
  }, [id, getByReception])

  const counts = useMemo(() => ({
    shortage: recordsList.filter(r => r.category === 'shortage').length,
    reconciled: recordsList.filter(r => r.category === 'reconciled').length,
    surplus: recordsList.filter(r => r.category === 'surplus').length,
  }), [recordsList])

  const visibleRecords = activeCategory === 'all'
    ? recordsList
    : recordsList.filter(r => r.category === activeCategory)

  if (!reception) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-400">Conciliación no encontrada</p>
        <Button variant="secondary" className="mt-4" onClick={() => navigate('/reconciliations')}>
          Volver
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{reception.supplierName}</h1>
          <p className="text-sm text-gray-500">
            {new Date(reception.date).toLocaleDateString()}
            {reception.notes && ` · ${reception.notes}`}
          </p>
        </div>
        <Button variant="secondary" onClick={() => navigate('/reconciliations')}>Volver</Button>
      </div>
      <CategoryTabs activeCategory={activeCategory} onCategoryChange={setActiveCategory} counts={counts} />
      <Card>
        <ReconciliationTable records={visibleRecords} />
      </Card>
    </div>
  )
}
