import { useState, useCallback, useEffect } from 'react'
import type { ReconciliationRecord, ReconciliationCategory } from '../types'
import { ReconciliationStore } from '../lib/storage'

export function useReconciliations() {
  const [records, setRecords] = useState<ReconciliationRecord[]>([])

  const refresh = useCallback(() => {
    setRecords(ReconciliationStore.getAll())
  }, [])

  useEffect(() => { refresh() }, [refresh])

  const getByReception = useCallback((receptionId: string) => {
    return ReconciliationStore.getByReception(receptionId)
  }, [])

  const getByCategory = useCallback((category: ReconciliationCategory) => {
    return records.filter(r => r.category === category)
  }, [records])

  const getSummary = useCallback(() => {
    const shortage = records.filter(r => r.category === 'shortage').length
    const reconciled = records.filter(r => r.category === 'reconciled').length
    const surplus = records.filter(r => r.category === 'surplus').length
    return { shortage, reconciled, surplus, total: records.length }
  }, [records])

  return { records, getByReception, getByCategory, getSummary, refresh }
}
