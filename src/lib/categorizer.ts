import type { ReceptionItem, ReconciliationRecord, ReconciliationCategory, Reception } from '../types'

export function categorizeItems(
  items: ReceptionItem[],
  reception: Reception
): ReconciliationRecord[] {
  return items.map(item => {
    const diff = item.receivedQty - item.reportedQty
    let category: ReconciliationCategory

    if (diff < 0) {
      category = 'shortage' // Menos carga
    } else if (diff === 0) {
      category = 'reconciled' // Conciliado
    } else {
      category = 'surplus' // Más carga
    }

    const record: ReconciliationRecord = {
      id: crypto.randomUUID(),
      receptionId: reception.id,
      productId: item.productId,
      barcode: item.barcode,
      productName: item.productName,
      reportedQty: item.reportedQty,
      receivedQty: item.receivedQty,
      difference: diff,
      category,
      date: reception.date,
      supplierId: reception.supplierId,
      supplierName: reception.supplierName,
    }

    return record
  })
}

export function getCategoryLabel(category: ReconciliationCategory): string {
  const labels: Record<ReconciliationCategory, string> = {
    shortage: 'Menos Carga',
    reconciled: 'Conciliado',
    surplus: 'Más Carga',
  }
  return labels[category]
}

export function getCategoryColor(category: ReconciliationCategory): string {
  const colors: Record<ReconciliationCategory, string> = {
    shortage: 'text-red-600 bg-red-100 dark:text-red-400 dark:bg-red-900/30',
    reconciled: 'text-green-600 bg-green-100 dark:text-green-400 dark:bg-green-900/30',
    surplus: 'text-yellow-600 bg-yellow-100 dark:text-yellow-400 dark:bg-yellow-900/30',
  }
  return colors[category]
}
