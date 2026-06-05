import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useReceptions } from '../hooks/useReceptions'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Select from '../components/ui/Select'

export default function Receptions() {
  const navigate = useNavigate()
  const { receptions } = useReceptions()
  const [statusFilter, setStatusFilter] = useState('')
  const [search, setSearch] = useState('')

  const filtered = receptions.filter(r => {
    if (statusFilter && r.status !== statusFilter) return false
    if (search && !r.supplierName.toLowerCase().includes(search.toLowerCase())) return false
    return true
  }).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Recepciones</h1>
        <Button onClick={() => navigate('/receptions/new')}>Nueva Recepción</Button>
      </div>
      <div className="flex gap-4">
        <Input placeholder="Buscar por proveedor..." value={search} onChange={(e) => setSearch(e.target.value)} className="max-w-xs" />
        <Select options={[{ value: 'open', label: 'Abiertas' }, { value: 'closed', label: 'Cerradas' }]} value={statusFilter} onChange={setStatusFilter} placeholder="Todos los estados" className="max-w-[200px]" />
      </div>
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="border-b dark:border-gray-700">
              <tr className="text-gray-500 dark:text-gray-400">
                <th className="pb-3 font-medium">Fecha</th>
                <th className="pb-3 font-medium">Proveedor</th>
                <th className="pb-3 font-medium">Estado</th>
                <th className="pb-3 font-medium">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y dark:divide-gray-800">
              {filtered.map(r => (
                <tr key={r.id} className="text-gray-900 dark:text-gray-100">
                  <td className="py-3">{new Date(r.date).toLocaleDateString()}</td>
                  <td className="py-3">{r.supplierName}</td>
                  <td className="py-3">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                      r.status === 'open' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
                    }`}>{r.status === 'open' ? 'Abierta' : 'Cerrada'}</span>
                  </td>
                  <td className="py-3">
                    <Button variant="ghost" size="sm" onClick={() => navigate(`/receptions/${r.id}`)}>{r.status === 'open' ? 'Procesar' : 'Ver'}</Button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan={4} className="py-8 text-center text-gray-400">No hay recepciones</td></tr>}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
