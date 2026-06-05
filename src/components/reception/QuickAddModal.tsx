import { useState } from 'react'
import Modal from '../ui/Modal'
import Input from '../ui/Input'
import Button from '../ui/Button'

interface QuickAddModalProps {
  isOpen: boolean
  onClose: () => void
  onAdd: (productId: string, barcode: string, productName: string, quantity: number) => void
}

export default function QuickAddModal({ isOpen, onClose, onAdd }: QuickAddModalProps) {
  const [barcode, setBarcode] = useState('')
  const [name, setName] = useState('')
  const [quantity, setQuantity] = useState('1')

  const handleAdd = () => {
    if (!barcode.trim()) return
    onAdd(barcode.trim(), barcode.trim(), name.trim() || barcode.trim(), parseInt(quantity) || 1)
    setBarcode('')
    setName('')
    setQuantity('1')
    onClose()
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Agregar producto">
      <div className="space-y-4">
        <Input label="Código de barras" value={barcode} onChange={(e) => setBarcode(e.target.value)} placeholder="Escaneá o escribí el código" autoFocus />
        <Input label="Nombre" value={name} onChange={(e) => setName(e.target.value)} placeholder="Nombre del producto (opcional si ya existe)" />
        <Input label="Cantidad recibida" type="number" value={quantity} onChange={(e) => setQuantity(e.target.value)} min="1" />
        <div className="flex justify-end gap-2">
          <Button variant="secondary" onClick={onClose}>Cancelar</Button>
          <Button onClick={handleAdd} disabled={!barcode.trim()}>Agregar</Button>
        </div>
      </div>
    </Modal>
  )
}
