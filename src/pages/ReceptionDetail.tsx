import { useState, useEffect, useMemo } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useReceptions } from '../hooks/useReceptions'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Card from '../components/ui/Card'
import QuickAddModal from '../components/reception/QuickAddModal'
import { ReceptionItemStore, idGenerator } from '../lib/storage'
import type { ReceptionItem } from '../types'

export default function ReceptionDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { receptions, getReceptionItems, toggleItemCheck, uncheckItem, updateItemQty, closeReception } = useReceptions()
  const [items, setItems] = useState<ReceptionItem[]>([])
  const [search, setSearch] = useState('')
  const [quickAddOpen, setQuickAddOpen] = useState(false)
  const [closing, setClosing] = useState(false)
  const reception = receptions.find(r => r.id === id)

  useEffect(() => { if (id) setItems(getReceptionItems(id)) }, [id, getReceptionItems])
  const refreshItems = () => { if (id) setItems(getReceptionItems(id)) }

  const handleToggle = (itemId: string, isChecked: boolean) => {
    if (isChecked) uncheckItem(itemId); else toggleItemCheck(itemId)
    refreshItems()
  }

  const handleClose = () => {
    if (!id) return
    setClosing(true)
    if (closeReception(id)) navigate('/receptions')
    setClosing(false)
  }

  const sortedItems = useMemo(() => [...items].sort((a, b) => a.productName.localeCompare(b.productName)), [items])
  const filtered = search ? sortedItems.filter(i => i.productName.toLowerCase().includes(search.toLowerCase()) || i.barcode.toLowerCase().includes(search.toLowerCase())) : sortedItems

  if (!reception) return (
    <div className="text-center py-12">
      <p className="text-gray-400">Recepción no encontrada</p>
      <Button variant="secondary" className="mt-4" onClick={() => navigate('/receptions')}>Volver</Button>
    </div>
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{reception.supplierName}</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">{new Date(reception.date).toLocaleDateString()}{reception.notes && ` · ${reception.notes}`}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={() => navigate('/receptions')}>Volver</Button>
          {reception.status === 'open' && (
            <>
              <Button onClick={() => setQuickAddOpen(true)}>Agregar Producto</Button>
              <Button variant="danger" onClick={handleClose} disabled={closing}>{closing ? 'Cerrando...' : 'Cerrar Recepción'}</Button>
            </>
          )}
        </div>
      </div>
      {reception.status === 'open' && <Input placeholder="Buscar producto por nombre o código..." value={search} onChange={(e) => setSearch(e.target.value)} />}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="border-b dark:border-gray-700">
              <tr className="text-gray-500 dark:text-gray-400">
                <th className="pb-3 font-medium w-10">#</th>
                <th className="pb-3 font-medium">Producto</th>
                <th className="pb-3 font-medium">Código</th>
                <th className="pb-3 font-medium text-right">Reportado</th>
                <th className="pb-3 font-medium text-right">Recibido</th>
                {reception.status === 'open' && <th className="pb-3 font-medium">Acción</th>}
              </tr>
            </thead>
            <tbody className="divide-y dark:divide-gray-800">
              {filtered.map(item => (
                <tr key={item.id} className={`${item.isChecked ? 'bg-gray-50 dark:bg-gray-800/50' : ''}`}>
                  <td className="py-3">
                    <input type="checkbox" checked={item.isChecked} onChange={() => handleToggle(item.id, item.isChecked)} className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                  </td>
                  <td className="py-3 font-medium text-gray-900 dark:text-white">{item.productName}</td>
                  <td className="py-3 font-mono text-gray-500">{item.barcode}</td>
                  <td className="py-3 text-right">{item.reportedQty}</td>
                  <td className="py-3 text-right">
                    {reception.status === 'open' && item.isChecked ? (
                      <input type="number" min="0" defaultValue={item.receivedQty} onBlur={(e) => updateItemQty(item.id, parseInt(e.target.value) || 0)} className="w-20 rounded border border-gray-300 px-2 py-1 text-right text-sm dark:border-gray-600 dark:bg-gray-800" />
                    ) : <span>{item.receivedQty}</span>}
                  </td>
                  {reception.status === 'open' && (
                    <td className="py-3">
                      {item.isChecked
                        ? <Button variant="ghost" size="sm" onClick={() => handleToggle(item.id, item.isChecked)}>Desmarcar</Button>
                        : <Button size="sm" onClick={() => handleToggle(item.id, item.isChecked)}>Recibido</Button>}
                    </td>
                  )}
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan={6} className="py-8 text-center text-gray-400">{search ? 'Sin resultados' : 'No hay items en esta recepción'}</td></tr>}
            </tbody>
          </table>
        </div>
      </Card>
      <QuickAddModal isOpen={quickAddOpen} onClose={() => setQuickAddOpen(false)} onAdd={(productId, barcode, productName, quantity) => {
        const item: ReceptionItem = { id: idGenerator(), receptionId: id!, productId, barcode, productName, reportedQty: 0, receivedQty: quantity, isChecked: true }
        ReceptionItemStore.add(item)
        refreshItems()
      }} />
    </div>
  )
}
