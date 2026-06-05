import { useReconciliations } from '../hooks/useReconciliations'
import SummaryCards from '../components/dashboard/SummaryCards'
import RegistrationsChart from '../components/dashboard/RegistrationsChart'

export default function Dashboard() {
  const { records, getSummary } = useReconciliations()
  const summary = getSummary()
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
      <SummaryCards shortage={summary.shortage} reconciled={summary.reconciled} surplus={summary.surplus} total={summary.total} />
      <RegistrationsChart records={records} />
    </div>
  )
}
