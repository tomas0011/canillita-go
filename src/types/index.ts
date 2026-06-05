// Domain types for canillita-go

export interface Product {
  id: string
  barcode: string
  name: string
  createdAt: string // ISO date
}

export interface Supplier {
  id: string
  name: string
  /** Optional contact info (phone, email, etc.) */
  contact?: string
  createdAt: string
}

/**
 * A reception groups items received from a single supplier on a given date.
 * - `supplierName` is denormalized for display convenience.
 * - `status: 'open'` means items can still be edited; `'closed'` locks the reception
 *   and triggers reconciliation.
 */
export interface Reception {
  id: string
  supplierId: string
  /** Denormalized for display */
  supplierName: string
  date: string // ISO date
  notes?: string
  status: 'open' | 'closed'
  createdAt: string
}

/**
 * A single line item inside a reception.
 * - `barcode` and `productName` are denormalized for display.
 * - `isChecked` toggles whether the item physically arrived.
 */
export interface ReceptionItem {
  id: string
  receptionId: string
  productId: string
  /** Denormalized for display */
  barcode: string
  /** Denormalized for display */
  productName: string
  /** Quantity reported by the supplier (from CSV) */
  reportedQty: number
  /** Quantity actually received (toggled during reception) */
  receivedQty: number
  /** Whether the item was checked during reception processing */
  isChecked: boolean
}

/** Categorization of a reconciliation record: shortage, reconciled, or surplus. */
export type ReconciliationCategory = 'shortage' | 'reconciled' | 'surplus'

/**
 * A record produced after closing a reception, comparing reported vs received quantities.
 * - `difference = receivedQty - reportedQty` (negative = shortage, positive = surplus).
 * - `category` is derived from the difference.
 */
export interface ReconciliationRecord {
  id: string
  receptionId: string
  productId: string
  barcode: string
  productName: string
  reportedQty: number
  receivedQty: number
  /** receivedQty - reportedQty */
  difference: number
  category: ReconciliationCategory
  date: string // ISO date
  supplierId: string
  supplierName: string
}

/** Shape of a parsed CSV row from supplier reports. */
export interface CsvRow {
  nombre: string
  codigo: string
  cantidad: number
}
