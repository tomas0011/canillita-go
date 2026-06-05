import Papa from 'papaparse'
import type { CsvRow } from '../types'

export interface CsvParseResult {
  rows: CsvRow[]
  errors: { row: number; message: string }[]
  unmappedBarcodes: string[]
}

export function parseCsvFile(content: string): CsvParseResult {
  const result = Papa.parse<string[]>(content, {
    header: false,
    skipEmptyLines: true,
  })

  const rows: CsvRow[] = []
  const errors: { row: number; message: string }[] = []
  const unmappedBarcodes: string[] = []

  const data = result.data

  for (let i = 0; i < data.length; i++) {
    const values = data[i]

    // Skip header row: if first row looks like headers
    if (i === 0) {
      const first = (values[0] || '').toLowerCase()
      if (first === 'nombre' || first === 'name' || first === 'producto' || first === 'product') {
        continue
      }
    }

    if (values.length < 3) {
      errors.push({ row: i + 1, message: `Fila ${i + 1}: se esperaban 3 columnas (nombre, código, cantidad), se encontraron ${values.length}` })
      continue
    }

    const nombre = (values[0] || '').trim()
    const codigo = (values[1] || '').trim()
    const cantidad = parseInt((values[2] || '').trim(), 10)

    if (!nombre) {
      errors.push({ row: i + 1, message: `Fila ${i + 1}: nombre vacío` })
      continue
    }

    if (isNaN(cantidad) || cantidad < 0) {
      errors.push({ row: i + 1, message: `Fila ${i + 1}: cantidad inválida "${values[2]}"` })
      continue
    }

    rows.push({ nombre, codigo, cantidad })
  }

  return { rows, errors, unmappedBarcodes }
}
