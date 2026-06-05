import { useState } from 'react'
import { useSuppliers } from '../hooks/useSuppliers'
import Card from '../components/ui/Card'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'
import Modal from '../components/ui/Modal'

export default function Suppliers() {
  const { suppliers, addSupplier, updateSupplier, deleteSupplier, searchSuppliers } = useSuppliers()
  const [search, setSearch] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editId, setEditId] = useState<string | null>(null)
  const [form, setForm] = useState({ name: '', contact: '' })

  const displayed = search ? searchSuppliers(search) : [...suppliers].sort((a, b) => a.name.localeCompare(b.name))

  const openNew = () => { setEditId(null); setForm({ name: '', contact: '' }); setModalOpen(true) }
  const openEdit = (s: typeof suppliers[0]) => { setEditId(s.id); setForm({ name: s.name, contact: s.contact || '' }); setModalOpen(true) }
  const handleSave = () => {
    if (editId) {
      updateSupplier(editId, { name: form.name, contact: form.contact || undefined })
    } else {
      addSupplier(form.name, form.contact || undefined)
    }
    setModalOpen(false)
  }
  const handleDelete = (id: string) => { if (confirm('¿Eliminar este proveedor?')) deleteSupplier(id) }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Proveedores</h1>
        <Button onClick={openNew}>Nuevo Proveedor</Button>
      </div>

      <Input placeholder="Buscar proveedor..." value={search} onChange={(e) => setSearch(e.target.value)} />

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="border-b dark:border-gray-700">
              <tr className="text-gray-500 dark:text-gray-400">
                <th className="pb-3 font-medium">Nombre</th>
                <th className="pb-3 font-medium">Contacto</th>
                <th className="pb-3 font-medium">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y dark:divide-gray-800">
              {displayed.map(s => (
                <tr key={s.id} className="text-gray-900 dark:text-gray-100">
                  <td className="py-3">{s.name}</td>
                  <td className="py-3 text-gray-500">{s.contact || '—'}</td>
                  <td className="py-3 space-x-2">
                    <Button variant="ghost" size="sm" onClick={() => openEdit(s)}>Editar</Button>
                    <Button variant="danger" size="sm" onClick={() => handleDelete(s.id)}>Eliminar</Button>
                  </td>
                </tr>
              ))}
              {displayed.length === 0 && (
                <tr><td colSpan={3} className="py-8 text-center text-gray-400">No hay proveedores</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editId ? 'Editar Proveedor' : 'Nuevo Proveedor'}>
        <div className="space-y-4">
          <Input label="Nombre" value={form.name} onChange={(e) => setForm(f => ({ ...f, name: e.target.value }))} />
          <Input label="Contacto (opcional)" value={form.contact} onChange={(e) => setForm(f => ({ ...f, contact: e.target.value }))} />
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancelar</Button>
            <Button onClick={handleSave} disabled={!form.name}>Guardar</Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
