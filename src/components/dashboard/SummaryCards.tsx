import Card from '../ui/Card'

interface SummaryCardsProps {
  shortage: number
  reconciled: number
  surplus: number
  total: number
}

export default function SummaryCards({ shortage, reconciled, surplus, total }: SummaryCardsProps) {
  const cards = [
    { label: 'Menos Carga', value: shortage, color: 'text-red-600 dark:text-red-400', bg: 'bg-red-50 dark:bg-red-900/20' },
    { label: 'Conciliados', value: reconciled, color: 'text-green-600 dark:text-green-400', bg: 'bg-green-50 dark:bg-green-900/20' },
    { label: 'Más Carga', value: surplus, color: 'text-yellow-600 dark:text-yellow-400', bg: 'bg-yellow-50 dark:bg-yellow-900/20' },
  ]

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <Card>
        <p className="text-sm text-gray-500 dark:text-gray-400">Total Registros</p>
        <p className="mt-1 text-3xl font-bold text-gray-900 dark:text-white">{total}</p>
      </Card>
      {cards.map(c => (
        <Card key={c.label} className={c.bg}>
          <p className="text-sm text-gray-500 dark:text-gray-400">{c.label}</p>
          <p className={`mt-1 text-3xl font-bold ${c.color}`}>{c.value}</p>
        </Card>
      ))}
    </div>
  )
}
