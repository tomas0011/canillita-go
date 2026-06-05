import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSuppliers } from '../hooks/useSuppliers'
import { useProducts } from '../hooks/useProducts'
import { useReceptions } from '../hooks/useReceptions'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Select from '../components/ui/Select'
import CSVUploader from '../components/reception/CSVUploader'
import type { CsvRow } from '../types'

export default function ReceptionNew() {
  const navigate = useNavigate()
  const { suppliers } = useSuppliers()
  const { products, addProduct } = useProducts()
  const { createReception, addItemsToReception } = useReceptions()
  const [step, setStep] = useState<'supplier' | 'csv'>('supplier')
  const [supplierId, setSupplierId] = useState('')
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])
  const [notes, setNotes] = useState('')
  const selectedSupplier = suppliers.find(s => s.id === supplierId)
  const knownBarcodes = useMemo(() => new Set(products.map(p => p.barcode)), [products])

  const handleCSVData = async (rows: CsvRow[]) => {
    if (!supplierId || !selectedSupplier) return
    const reception = createReception(supplierId, selectedSupplier.name, date, notes || undefined)
    const items = rows.map(row => {
      const product = addProduct(row.codigo, row.nombre)
      return { productId: product.id, barcode: row.codigo, productName: row.nombre, reportedQty: row.cantidad, receivedQty: 0 }
    })
    addItemsToReception(reception.id, items)
    navigate(`/receptions/${reception.id}`)
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Nueva Recepción</h1>
      {step === 'supplier' && (
        <Card title="Seleccionar Proveedor">
          <div className="space-y-4">
            <Select label="Proveedor" options={suppliers.map(s => ({ value: s.id, label: s.name }))} value={supplierId} onChange={setSupplierId} placeholder="Seleccioná un proveedor..." />
            <Input label="Fecha de recepción" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            <Input label="Notas (opcional)" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Ej: entrega de la mañana" />
            <div className="flex justify-end">
              <Button onClick={() => setStep('csv')} disabled={!supplierId}>Siguiente: Cargar CSV</Button>
            </div>
          </div>
        </Card>
      )}
      {step === 'csv' && (
        <Card title="Cargar Reporte del Proveedor">
          <CSVUploader onData={handleCSVData} onBack={() => setStep('supplier')} knownBarcodes={knownBarcodes} />
        </Card>
      )}
    </div>
  )
}
