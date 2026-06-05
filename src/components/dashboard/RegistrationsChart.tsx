import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import Card from '../ui/Card'
import type { ReconciliationRecord } from '../../types'

interface RegistrationsChartProps {
  records: ReconciliationRecord[]
}

export default function RegistrationsChart({ records }: RegistrationsChartProps) {
  const grouped = records.reduce<Record<string, { date: string; shortage: number; reconciled: number; surplus: number }>>((acc, r) => {
    const dateKey = r.date.split('T')[0]
    if (!acc[dateKey]) acc[dateKey] = { date: dateKey, shortage: 0, reconciled: 0, surplus: 0 }
    acc[dateKey][r.category]++
    return acc
  }, {})

  const data = Object.values(grouped).sort((a, b) => a.date.localeCompare(b.date))

  if (data.length === 0) {
    return (
      <Card title="Registros por Fecha">
        <div className="flex h-64 items-center justify-center text-gray-400">
          <p>No hay datos para mostrar. Cargá una recepción para ver el gráfico.</p>
        </div>
      </Card>
    )
  }

  return (
    <Card title="Registros por Fecha">
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="date" tick={{ fontSize: 12 }} stroke="#9ca3af" />
            <YAxis tick={{ fontSize: 12 }} stroke="#9ca3af" />
            <Tooltip />
            <Legend />
            <Bar dataKey="shortage" name="Menos Carga" fill="#ef4444" radius={[4, 4, 0, 0]} />
            <Bar dataKey="reconciled" name="Conciliados" fill="#22c55e" radius={[4, 4, 0, 0]} />
            <Bar dataKey="surplus" name="Más Carga" fill="#eab308" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}
