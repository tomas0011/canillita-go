import type { Product, Supplier, Reception, ReceptionItem, ReconciliationRecord } from '../types'

// Storage keys
const KEYS = {
  products: 'canillita-products',
  suppliers: 'canillita-suppliers',
  receptions: 'canillita-receptions',
  receptionItems: 'canillita-reception-items',
  reconciliations: 'canillita-reconciliations',
} as const

function getAll<T>(key: string): T[] {
  const raw = localStorage.getItem(key)
  return raw ? JSON.parse(raw) as T[] : []
}

function saveAll<T>(key: string, data: T[]): void {
  localStorage.setItem(key, JSON.stringify(data))
}

// Generic CRUD
export function getItems<T>(key: string): T[] { return getAll<T>(key) }
export function getItemById<T extends { id: string }>(key: string, id: string): T | undefined {
  return getAll<T>(key).find(item => item.id === id)
}
export function addItem<T extends { id: string }>(key: string, item: T): T {
  const items = getAll<T>(key)
  items.push(item)
  saveAll(key, items)
  return item
}
export function updateItem<T extends { id: string }>(key: string, id: string, updates: Partial<T>): T | undefined {
  const items = getAll<T>(key)
  const index = items.findIndex(item => item.id === id)
  if (index === -1) return undefined
  items[index] = { ...items[index], ...updates }
  saveAll(key, items)
  return items[index]
}
export function deleteItem<T extends { id: string }>(key: string, id: string): boolean {
  const items = getAll<T>(key)
  const filtered = items.filter(item => item.id !== id)
  if (filtered.length === items.length) return false
  saveAll(key, filtered)
  return true
}
export function getItemsByIds<T extends { id: string }>(key: string, ids: string[]): T[] {
  return getAll<T>(key).filter(item => ids.includes(item.id))
}

// Entity-specific helpers
export function idGenerator(): string {
  return crypto.randomUUID()
}

// Entity CRUD
export const ProductStore = {
  getAll: () => getAll<Product>(KEYS.products),
  getById: (id: string) => getItemById<Product>(KEYS.products, id),
  add: (product: Product) => addItem<Product>(KEYS.products, product),
  update: (id: string, updates: Partial<Product>) => updateItem<Product>(KEYS.products, id, updates),
  delete: (id: string) => deleteItem<Product>(KEYS.products, id),
}

export const SupplierStore = {
  getAll: () => getAll<Supplier>(KEYS.suppliers),
  getById: (id: string) => getItemById<Supplier>(KEYS.suppliers, id),
  add: (supplier: Supplier) => addItem<Supplier>(KEYS.suppliers, supplier),
  update: (id: string, updates: Partial<Supplier>) => updateItem<Supplier>(KEYS.suppliers, id, updates),
  delete: (id: string) => deleteItem<Supplier>(KEYS.suppliers, id),
}

export const ReceptionStore = {
  getAll: () => getAll<Reception>(KEYS.receptions),
  getById: (id: string) => getItemById<Reception>(KEYS.receptions, id),
  add: (reception: Reception) => addItem<Reception>(KEYS.receptions, reception),
  update: (id: string, updates: Partial<Reception>) => updateItem<Reception>(KEYS.receptions, id, updates),
  delete: (id: string) => deleteItem<Reception>(KEYS.receptions, id),
}

export const ReceptionItemStore = {
  getAll: () => getAll<ReceptionItem>(KEYS.receptionItems),
  getByReception: (receptionId: string) => getAll<ReceptionItem>(KEYS.receptionItems).filter(i => i.receptionId === receptionId),
  add: (item: ReceptionItem) => addItem<ReceptionItem>(KEYS.receptionItems, item),
  update: (id: string, updates: Partial<ReceptionItem>) => updateItem<ReceptionItem>(KEYS.receptionItems, id, updates),
  deleteByReception: (receptionId: string) => {
    const items = getAll<ReceptionItem>(KEYS.receptionItems).filter(i => i.receptionId !== receptionId)
    saveAll(KEYS.receptionItems, items)
  },
  addBatch: (items: ReceptionItem[]) => {
    const existing = getAll<ReceptionItem>(KEYS.receptionItems)
    existing.push(...items)
    saveAll(KEYS.receptionItems, existing)
  },
}

export const ReconciliationStore = {
  getAll: () => getAll<ReconciliationRecord>(KEYS.reconciliations),
  getByReception: (receptionId: string) => getAll<ReconciliationRecord>(KEYS.reconciliations).filter(r => r.receptionId === receptionId),
  addBatch: (records: ReconciliationRecord[]) => {
    const existing = getAll<ReconciliationRecord>(KEYS.reconciliations)
    existing.push(...records)
    saveAll(KEYS.reconciliations, existing)
  },
}
