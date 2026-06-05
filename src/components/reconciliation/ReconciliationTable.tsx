import { useState, useMemo } from 'react'
import type { ReconciliationRecord, ReconciliationCategory } from '../../types'
import Badge from '../ui/Badge'
import Input from '../ui/Input'

interface ReconciliationTableProps {
  records: ReconciliationRecord[]
}

export default function ReconciliationTable({ records }: ReconciliationTableProps) {
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState<ReconciliationCategory | 'all'>('all')
  const [stockOutOnly, setStockOutOnly] = useState(false)

  const filtered = useMemo(() => {
    return records.filter(r => {
      if (categoryFilter !== 'all' && r.category !== categoryFilter) return false
      if (stockOutOnly && r.receivedQty > 0) return false
      if (search) {
        const q = search.toLowerCase()
        return r.productName.toLowerCase().includes(q) || r.barcode.toLowerCase().includes(q)
      }
      return true
    }).sort((a, b) => a.productName.localeCompare(b.productName))
  }, [records, search, categoryFilter, stockOutOnly])

  if (records.length === 0) {
    return <div className="py-8 text-center text-gray-400">No hay registros de conciliación</div>
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-4">
        <Input
          placeholder="Buscar producto..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="max-w-xs"
        />
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value as ReconciliationCategory | 'all')}
          className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-white"
        >
          <option value="all">Todas las categorías</option>
          <option value="shortage">Menos Carga</option>
          <option value="reconciled">Conciliados</option>
          <option value="surplus">Más Carga</option>
        </select>
        <label className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
          <input
            type="checkbox"
            checked={stockOutOnly}
            onChange={(e) => setStockOutOnly(e.target.checked)}
            className="rounded border-gray-300 text-blue-600"
          />
          Solo stock out (no recibidos)
        </label>
      </div>
      <div className="overflow-x-auto rounded-lg border dark:border-gray-700">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 dark:bg-gray-800">
            <tr>
              <th className="px-4 py-3 text-left font-medium text-gray-500">Producto</th>
              <th className="px-4 py-3 text-left font-medium text-gray-500">Código</th>
              <th className="px-4 py-3 text-right font-medium text-gray-500">Reportado</th>
              <th className="px-4 py-3 text-right font-medium text-gray-500">Recibido</th>
              <th className="px-4 py-3 text-right font-medium text-gray-500">Diferencia</th>
              <th className="px-4 py-3 font-medium text-gray-500">Categoría</th>
            </tr>
          </thead>
          <tbody className="divide-y dark:divide-gray-800">
            {filtered.map(r => (
              <tr key={r.id} className="text-gray-900 dark:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                <td className="px-4 py-3 font-medium">{r.productName}</td>
                <td className="px-4 py-3 font-mono text-gray-500">{r.barcode}</td>
                <td className="px-4 py-3 text-right">{r.reportedQty}</td>
                <td className="px-4 py-3 text-right">{r.receivedQty}</td>
                <td className={`px-4 py-3 text-right font-medium ${r.difference < 0 ? 'text-red-600' : r.difference > 0 ? 'text-yellow-600' : 'text-green-600'}`}>
                  {r.difference > 0 ? '+' : ''}{r.difference}
                </td>
                <td className="px-4 py-3">
                  <Badge category={r.category} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-sm text-gray-400">Mostrando {filtered.length} de {records.length} registros</p>
    </div>
  )
}
