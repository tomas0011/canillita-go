import { useState, useCallback, useEffect } from 'react'
import type { Supplier } from '../types'
import { SupplierStore, idGenerator } from '../lib/storage'

export function useSuppliers() {
  const [suppliers, setSuppliers] = useState<Supplier[]>([])

  const refresh = useCallback(() => {
    setSuppliers(SupplierStore.getAll())
  }, [])

  useEffect(() => { refresh() }, [refresh])

  const addSupplier = useCallback((name: string, contact?: string): Supplier => {
    const supplier: Supplier = {
      id: idGenerator(),
      name,
      contact,
      createdAt: new Date().toISOString(),
    }
    SupplierStore.add(supplier)
    refresh()
    return supplier
  }, [refresh])

  const updateSupplier = useCallback((id: string, updates: Partial<Supplier>) => {
    const result = SupplierStore.update(id, updates)
    if (result) refresh()
    return result
  }, [refresh])

  const deleteSupplier = useCallback((id: string) => {
    const result = SupplierStore.delete(id)
    if (result) refresh()
    return result
  }, [refresh])

  const searchSuppliers = useCallback((query: string) => {
    if (!query.trim()) return suppliers
    const q = query.toLowerCase()
    return suppliers.filter(s => s.name.toLowerCase().includes(q))
  }, [suppliers])

  return { suppliers, addSupplier, updateSupplier, deleteSupplier, searchSuppliers, refresh }
}
