import { useState, useCallback, useEffect } from 'react'
import type { Product } from '../types'
import { ProductStore, idGenerator } from '../lib/storage'

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([])

  const refresh = useCallback(() => {
    setProducts(ProductStore.getAll())
  }, [])

  useEffect(() => { refresh() }, [refresh])

  const addProduct = useCallback((barcode: string, name: string): Product => {
    const product: Product = {
      id: idGenerator(),
      barcode,
      name,
      createdAt: new Date().toISOString(),
    }
    ProductStore.add(product)
    refresh()
    return product
  }, [refresh])

  const updateProduct = useCallback((id: string, updates: Partial<Product>): Product | undefined => {
    const result = ProductStore.update(id, updates)
    if (result) refresh()
    return result
  }, [refresh])

  const deleteProduct = useCallback((id: string): boolean => {
    const result = ProductStore.delete(id)
    if (result) refresh()
    return result
  }, [refresh])

  const searchProducts = useCallback((query: string): Product[] => {
    if (!query.trim()) return products
    const q = query.toLowerCase()
    return products.filter(p =>
      p.name.toLowerCase().includes(q) || p.barcode.toLowerCase().includes(q)
    )
  }, [products])

  const findOrCreateByBarcode = useCallback((barcode: string, name?: string): Product => {
    const existing = products.find(p => p.barcode === barcode)
    if (existing) return existing
    return addProduct(barcode, name || barcode)
  }, [products, addProduct])

  return { products, addProduct, updateProduct, deleteProduct, searchProducts, findOrCreateByBarcode, refresh }
}
