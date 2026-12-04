import { format } from 'date-fns'
import { Link } from 'react-router-dom'

import { DetailsIcon } from '@/assets/icons'

const ChecklistHistoryTable = ({ checklists = [] }) => {
  const handleDateFormat = (dateString) => {
    const dateFormatted = format(new Date(dateString), 'dd/MM/yyyy')
    return dateFormatted
  }

  const handleMachineModel = (machine_type, model) => {
    return `${machine_type} - ${model}`
  }

  return (
    <table className="w-full table-fixed">
      <colgroup>
        <col style={{ width: '13%' }} />
        <col style={{ width: '27%' }} />
        <col style={{ width: '13%' }} />
        <col style={{ width: '22%' }} />
        <col style={{ width: '13%' }} />
        <col style={{ width: '11%' }} />
        <col style={{ width: '3%' }} />
      </colgroup>
      <thead className="text-md bg-opacity-5 text-brand-dark-blue">
        <tr className="border-b border-gray-300 text-center">
          <th className="p-2">Date</th>
          <th className="p-2">Machine Name</th>
          <th className="p-2">Completed</th>
          <th className="p-2">Completed By</th>
          <th className="p-2">Open</th>
          <th className="p-2">Defective</th>
          <th className="p-2"></th>
        </tr>
      </thead>
      <tbody className="divide-y divide-gray-200 text-sm text-brand-dark-blue">
        {checklists.length === 0 ? (
          <tr>
            <td className="p-2 text-center" colSpan={7}>
              No checklists found.
            </td>
          </tr>
        ) : (
          checklists.map((checklist) => (
            <tr
              className="h-16 text-center hover:bg-gray-50"
              key={checklist.id}
            >
              <td className="p-2">{handleDateFormat(checklist.date)}</td>
              <td className="p-2">
                {handleMachineModel(checklist.machine_type, checklist.model)}
              </td>
              <td className="p-2">{checklist.completed ? 'Yes' : 'No'}</td>
              <td className="p-2">{checklist.completed_by}</td>
              <td className="p-2">{checklist.open ? 'Yes' : 'No'}</td>
              <td
                className={
                  checklist.defective ? 'p-2 font-bold text-red-500' : 'p-2'
                }
              >
                {checklist.defective ? 'Yes' : 'No'}
              </td>

              <td className="p-2">
                <Link
                  to={`/maintenance/checklist/${checklist.id}?model=${handleMachineModel(checklist.machine_type, checklist.model)}`}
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

export default ChecklistHistoryTable
