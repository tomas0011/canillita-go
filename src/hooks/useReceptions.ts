import { useState, useCallback, useEffect } from 'react'
import type { Reception, ReceptionItem } from '../types'
import { ReceptionStore, ReceptionItemStore, ReconciliationStore, idGenerator } from '../lib/storage'
import { categorizeItems } from '../lib/categorizer'

export function useReceptions() {
  const [receptions, setReceptions] = useState<Reception[]>([])

  const refresh = useCallback(() => {
    setReceptions(ReceptionStore.getAll())
  }, [])

  useEffect(() => { refresh() }, [refresh])

  const createReception = useCallback((supplierId: string, supplierName: string, date: string, notes?: string): Reception => {
    const reception: Reception = {
      id: idGenerator(),
      supplierId,
      supplierName,
      date,
      notes,
      status: 'open',
      createdAt: new Date().toISOString(),
    }
    ReceptionStore.add(reception)
    refresh()
    return reception
  }, [refresh])

  const addItemsToReception = useCallback((receptionId: string, items: Array<Omit<ReceptionItem, 'id' | 'receptionId' | 'isChecked'>>) => {
    const newItems: ReceptionItem[] = items.map(item => ({
      ...item,
      id: idGenerator(),
      receptionId,
      isChecked: false,
    }))
    ReceptionItemStore.addBatch(newItems)
    return newItems
  }, [])

  const toggleItemCheck = useCallback((itemId: string, receivedQty?: number) => {
    const updates: Partial<ReceptionItem> = { isChecked: true }
    if (receivedQty !== undefined) updates.receivedQty = receivedQty
    return ReceptionItemStore.update(itemId, updates)
  }, [])

  const uncheckItem = useCallback((itemId: string) => {
    return ReceptionItemStore.update(itemId, { isChecked: false })
  }, [])

  const updateItemQty = useCallback((itemId: string, receivedQty: number) => {
    return ReceptionItemStore.update(itemId, { receivedQty, isChecked: true })
  }, [])

  const closeReception = useCallback((receptionId: string): boolean => {
    const reception = ReceptionStore.getById(receptionId)
    if (!reception || reception.status === 'closed') return false

    const items = ReceptionItemStore.getByReception(receptionId)
    const records = categorizeItems(items, reception)
    ReconciliationStore.addBatch(records)
    ReceptionStore.update(receptionId, { status: 'closed' })
    refresh()
    return true
  }, [refresh])

  const getReceptionItems = useCallback((receptionId: string) => {
    return ReceptionItemStore.getByReception(receptionId)
  }, [])

  return {
    receptions,
    createReception,
    addItemsToReception,
    toggleItemCheck,
    uncheckItem,
    updateItemQty,
    closeReception,
    getReceptionItems,
    refresh,
  }
}
