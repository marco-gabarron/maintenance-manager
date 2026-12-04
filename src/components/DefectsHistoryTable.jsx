import { format } from 'date-fns'
import { useState } from 'react'
import { Link } from 'react-router-dom'

import { DetailsIcon, Tasks2Icon } from '@/assets/icons'

import EditChecklistDialog from './EditChecklistDialog'

const DefectsHistoryTable = ({ defects = [] }) => {
  const handleDateFormat = (dateString) => {
    const dateFormatted = format(new Date(dateString), 'dd/MM/yyyy')
    return dateFormatted
  }

  const [editChecklistIsOpen, setEditChecklistIsOpen] = useState(false)
  const [open, setOpen] = useState(false)
  const [corrective_action, setCorrectiveAction] = useState('')
  const [checklistId, setChecklistId] = useState(null)

  const handleMachineModel = (machine_type, model) => {
    return `${machine_type} - ${model}`
  }

  const handleEditChecklistClick = (defect) => {
    setOpen(defect.open)
    setCorrectiveAction(defect.corrective_action)
    setChecklistId(defect.id)
    setEditChecklistIsOpen(true)
  }

  return (
    <table className="w-full table-fixed">
      <colgroup>
        <col style={{ width: '5%' }} />
        <col style={{ width: '15%' }} />
        <col style={{ width: '5%' }} />
        <col style={{ width: '32%' }} />
        <col style={{ width: '5%' }} />
        <col style={{ width: '32%' }} />
        <col style={{ width: '3%' }} />
        <col style={{ width: '3%' }} />
      </colgroup>
      <thead className="text-md bg-opacity-5 text-brand-dark-blue">
        <tr className="border-b border-gray-300 text-center">
          <th className="p-2">Date</th>
          <th className="p-2">Machine Name</th>
          <th className="p-2">Completed By</th>
          <th className="p-2">Defects</th>
          <th className="p-2">Open</th>
          <th className="p-2">Corrective Action</th>
          <th className="p-2"></th>
          <th className="p-2"></th>
        </tr>
      </thead>
      <tbody className="divide-y divide-gray-200 text-sm text-brand-dark-blue">
        {defects.length === 0 ? (
          <tr>
            <td className="p-2 text-center" colSpan={7}>
              No defects found.
            </td>
          </tr>
        ) : (
          defects.map((defect) => (
            <tr className="h-16 text-center hover:bg-gray-50" key={defect.id}>
              <td className="p-2">{handleDateFormat(defect.date)}</td>
              <td className="p-2">
                {defect.machine_type} - {defect.model}
              </td>
              <td className="p-2">{defect.completed_by}</td>
              <td className="p-2">{defect.comments}</td>
              <td
                className={defect.open ? 'p-2 font-bold text-green-500' : 'p-2'}
              >
                {defect.open ? 'Yes' : 'No'}
              </td>
              <td className="p-2">{defect.corrective_action}</td>
              <td className="p-2">
                {/* <Link to={`/maintenance/checklists`}>
                  <Tasks2Icon />
                </Link> */}
                <button
                  className="py-1 text-xs opacity-50 hover:opacity-75"
                  onClick={() => handleEditChecklistClick(defect)}
                >
                  <Tasks2Icon />
                </button>
                <EditChecklistDialog
                  isOpen={editChecklistIsOpen}
                  model={handleMachineModel(defect.machine_type, defect.model)}
                  // If its something more complicated its worth to use like this and create a function up there
                  handleClose={() => setEditChecklistIsOpen(false)}
                  open={open}
                  corrective_action={corrective_action}
                  checklistId={checklistId}
                />
              </td>
              <td className="p-2 hover:opacity-40">
                <Link
                  to={`/maintenance/checklist/${defect.id}?model=${handleMachineModel(defect.machine_type, defect.model)}`}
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

export default DefectsHistoryTable
