import Tabs from '../ui/Tabs'

interface CategoryTabsProps {
  activeCategory: string
  onCategoryChange: (category: string) => void
  counts: Record<string, number>
}

const categories = [
  { id: 'all', label: 'Todos' },
  { id: 'shortage', label: 'Menos Carga' },
  { id: 'reconciled', label: 'Conciliados' },
  { id: 'surplus', label: 'Más Carga' },
]

export default function CategoryTabs({ activeCategory, onCategoryChange, counts }: CategoryTabsProps) {
  const tabs = categories.map(c => ({
    id: c.id,
    label: c.label,
    count: c.id === 'all' ? Object.values(counts).reduce((a, b) => a + b, 0) : counts[c.id] || 0,
  }))
  return <Tabs tabs={tabs} activeTab={activeCategory} onTabChange={onCategoryChange} />
}
