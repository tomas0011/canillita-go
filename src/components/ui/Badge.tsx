import type { ReconciliationCategory } from '../../types'
import { getCategoryColor, getCategoryLabel } from '../../lib/categorizer'

interface BadgeProps {
  category: ReconciliationCategory
}

export default function Badge({ category }: BadgeProps) {
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getCategoryColor(category)}`}>
      {getCategoryLabel(category)}
    </span>
  )
}
