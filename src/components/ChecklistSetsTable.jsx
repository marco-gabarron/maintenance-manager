import { Link } from 'react-router-dom'

import { DetailsIcon } from '@/assets/icons'

const ChecklistSetsTable = ({ checklistsets = [] }) => {
  return (
    <table className="w-full table-fixed">
      <colgroup>
        <col style={{ width: '70%' }} />
        <col style={{ width: '27%' }} />
        <col style={{ width: '3%' }} />
      </colgroup>
      <thead className="bg-opacity-5 text-lg text-brand-dark-blue">
        <tr className="border-b border-gray-300 text-left">
          <th className="p-2">Checklists</th>
          <th className="p-2"></th>
          <th className="p-2"></th>
        </tr>
      </thead>
      <tbody className="divide-y divide-gray-200 text-sm text-brand-dark-blue">
        {checklistsets.length === 0 ? (
          <tr>
            <td className="p-2 text-left" colSpan={7}>
              No checklists found.
            </td>
          </tr>
        ) : (
          checklistsets.map((checklist) => (
            <tr className="h-16 text-left hover:bg-gray-50" key={checklist.id}>
              <td className="p-2">{checklist.name}</td>
              <td className="p-2">{checklist.nquestions} Question(s)</td>
              <td className="p-2">
                <Link
                  to={`/maintenance/checklist-set/${checklist.id}?name=${checklist.name}`}
                >
                  <DetailsIcon />
                </Link>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  )
}

export default ChecklistSetsTable
