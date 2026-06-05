import { useState } from 'react'
import { useProducts } from '../hooks/useProducts'
import Card from '../components/ui/Card'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'
import Modal from '../components/ui/Modal'

export default function Products() {
  const { products, addProduct, updateProduct, deleteProduct, searchProducts } = useProducts()
  const [search, setSearch] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editId, setEditId] = useState<string | null>(null)
  const [form, setForm] = useState({ name: '', barcode: '' })

  const displayed = search ? searchProducts(search) : [...products].sort((a, b) => a.name.localeCompare(b.name))

  const openNew = () => { setEditId(null); setForm({ name: '', barcode: '' }); setModalOpen(true) }
  const openEdit = (p: typeof products[0]) => { setEditId(p.id); setForm({ name: p.name, barcode: p.barcode }); setModalOpen(true) }
  const handleSave = () => {
    if (editId) {
      updateProduct(editId, { name: form.name, barcode: form.barcode })
    } else {
      addProduct(form.barcode, form.name)
    }
    setModalOpen(false)
  }
  const handleDelete = (id: string) => { if (confirm('¿Eliminar este producto?')) deleteProduct(id) }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Productos</h1>
        <Button onClick={openNew}>Nuevo Producto</Button>
      </div>

      <Input
        placeholder="Buscar por nombre o código de barras..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="border-b dark:border-gray-700">
              <tr className="text-gray-500 dark:text-gray-400">
                <th className="pb-3 font-medium">Código</th>
                <th className="pb-3 font-medium">Nombre</th>
                <th className="pb-3 font-medium">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y dark:divide-gray-800">
              {displayed.map(p => (
                <tr key={p.id} className="text-gray-900 dark:text-gray-100">
                  <td className="py-3 font-mono text-sm">{p.barcode}</td>
                  <td className="py-3">{p.name}</td>
                  <td className="py-3 space-x-2">
                    <Button variant="ghost" size="sm" onClick={() => openEdit(p)}>Editar</Button>
                    <Button variant="danger" size="sm" onClick={() => handleDelete(p.id)}>Eliminar</Button>
                  </td>
                </tr>
              ))}
              {displayed.length === 0 && (
                <tr><td colSpan={3} className="py-8 text-center text-gray-400">No hay productos</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editId ? 'Editar Producto' : 'Nuevo Producto'}>
        <div className="space-y-4">
          <Input label="Código de barras" value={form.barcode} onChange={(e) => setForm(f => ({ ...f, barcode: e.target.value }))} />
          <Input label="Nombre" value={form.name} onChange={(e) => setForm(f => ({ ...f, name: e.target.value }))} />
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancelar</Button>
            <Button onClick={handleSave} disabled={!form.name || !form.barcode}>Guardar</Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
