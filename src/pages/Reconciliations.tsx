import { useNavigate } from 'react-router-dom'
import { useReceptions } from '../hooks/useReceptions'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'

export default function Reconciliations() {
  const navigate = useNavigate()
  const { receptions } = useReceptions()
  const closed = receptions
    .filter(r => r.status === 'closed')
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Conciliaciones</h1>
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="border-b dark:border-gray-700">
              <tr className="text-gray-500 dark:text-gray-400">
                <th className="pb-3 font-medium">Fecha</th>
                <th className="pb-3 font-medium">Proveedor</th>
                <th className="pb-3 font-medium">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y dark:divide-gray-800">
              {closed.map(r => (
                <tr key={r.id} className="text-gray-900 dark:text-gray-100">
                  <td className="py-3">{new Date(r.date).toLocaleDateString()}</td>
                  <td className="py-3">{r.supplierName}</td>
                  <td className="py-3">
                    <Button variant="ghost" size="sm" onClick={() => navigate(`/reconciliations/${r.id}`)}>
                      Ver detalle
                    </Button>
                  </td>
                </tr>
              ))}
              {closed.length === 0 && (
                <tr>
                  <td colSpan={3} className="py-8 text-center text-gray-400">
                    No hay recepciones cerradas.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
