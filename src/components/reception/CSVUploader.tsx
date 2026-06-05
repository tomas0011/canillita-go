import { useState, useRef } from 'react'
import { parseCsvFile } from '../../lib/csv'
import type { CsvRow } from '../../types'
import Button from '../ui/Button'

interface CSVUploaderProps {
  onData: (rows: CsvRow[]) => void
  onBack?: () => void
  knownBarcodes?: Set<string>
}

export default function CSVUploader({ onData, onBack, knownBarcodes }: CSVUploaderProps) {
  const [rows, setRows] = useState<CsvRow[]>([])
  const [errors, setErrors] = useState<{ row: number; message: string }[]>([])
  const [unmapped, setUnmapped] = useState<string[]>([])
  const [dragOver, setDragOver] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const downloadTemplate = () => {
    const template = 'nombre,código,cantidad\nEl Diario,9781234567890,10\nRevista Semanal,9780987654321,5\n'
    const blob = new Blob([template], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'plantilla-recepcion.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleFile = (file: File) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      const content = e.target?.result as string
      const result = parseCsvFile(content)
      setRows(result.rows)
      setErrors(result.errors)

      // Check for unmapped barcodes against known catalog
      const unknown: string[] = []
      if (knownBarcodes) {
        for (const row of result.rows) {
          if (!knownBarcodes.has(row.codigo)) {
            unknown.push(row.codigo)
          }
        }
      }
      setUnmapped(unknown)
    }
    reader.readAsText(file)
  }

  return (
    <div className="space-y-4">
      {rows.length === 0 ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Columnas esperadas: <span className="font-mono">nombre, código, cantidad</span>
            </p>
            <Button variant="ghost" size="sm" onClick={downloadTemplate}>
              ⬇ Descargar plantilla CSV
            </Button>
          </div>
          <div
            onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => { e.preventDefault(); setDragOver(false); handleFile(e.dataTransfer.files[0]) }}
            onClick={() => inputRef.current?.click()}
            className={`cursor-pointer rounded-xl border-2 border-dashed p-12 text-center transition-colors ${
              dragOver
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                : 'border-gray-300 hover:border-gray-400 dark:border-gray-600 dark:hover:border-gray-500'
            }`}
          >
            <p className="text-gray-500 dark:text-gray-400">
              Arrastrá un archivo CSV acá o hacé click para seleccionar
            </p>
            <p className="mt-1 text-xs text-gray-400 dark:text-gray-500">
              Columnas esperadas: nombre, código, cantidad
            </p>
            <input
              ref={inputRef}
              type="file"
              accept=".csv"
              className="hidden"
              onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
            />
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <h3 className="font-medium text-gray-900 dark:text-white">Vista previa ({rows.length} filas)</h3>
          {errors.length > 0 && (
            <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700 dark:bg-red-900/30 dark:text-red-400">
              <p className="font-medium">Errores ({errors.length}):</p>
              <ul className="mt-1 list-inside list-disc">
                {errors.map((e, i) => <li key={i}>Fila {e.row}: {e.message}</li>)}
              </ul>
            </div>
          )}
          {unmapped.length > 0 && (
            <div className="rounded-lg bg-yellow-50 p-3 text-sm text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400">
              <p className="font-medium">Códigos no reconocidos ({unmapped.length}):</p>
              <ul className="mt-1 list-inside list-disc">
                {unmapped.map((code, i) => <li key={i} className="font-mono">{code}</li>)}
              </ul>
              <p className="mt-1 text-xs">Estos productos se crearán automáticamente al confirmar.</p>
            </div>
          )}
          <div className="overflow-x-auto rounded-lg border dark:border-gray-700">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 dark:bg-gray-800">
                <tr>
                  <th className="px-4 py-2 text-left font-medium text-gray-500">Nombre</th>
                  <th className="px-4 py-2 text-left font-medium text-gray-500">Código</th>
                  <th className="px-4 py-2 text-right font-medium text-gray-500">Cantidad</th>
                </tr>
              </thead>
              <tbody className="divide-y dark:divide-gray-800">
                {rows.slice(0, 20).map((row, i) => (
                  <tr key={i} className="text-gray-900 dark:text-gray-100">
                    <td className="px-4 py-2">{row.nombre}</td>
                    <td className="px-4 py-2 font-mono">{row.codigo}</td>
                    <td className="px-4 py-2 text-right">{row.cantidad}</td>
                  </tr>
                ))}
                {rows.length > 20 && (
                  <tr><td colSpan={3} className="px-4 py-2 text-center text-gray-400">... y {rows.length - 20} filas más</td></tr>
                )}
              </tbody>
            </table>
          </div>
          <div className="flex gap-2">
            {onBack && <Button variant="secondary" onClick={onBack}>Volver</Button>}
            <Button onClick={() => onData(rows)} disabled={rows.length === 0}>Confirmar y crear recepción</Button>
          </div>
        </div>
      )}
    </div>
  )
}
