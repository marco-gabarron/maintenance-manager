import { forwardRef } from 'react'

import InputLabel from './InputLabel'

const ChecklistSetSelect = forwardRef((props, ref) => {
  const checklistSets = props.checklistsets || [] // Use the passed checklistSets prop or an empty array if not provided
  return (
    <div className="flex flex-col gap-1 text-left">
      <InputLabel htmlFor="area_id">Checklist Set</InputLabel>

      <select
        id="checklist_set_id"
        className="rounded-lg border border-solid border-[#ECECEC] px-4 py-3 outline-brand-primary placeholder:text-sm placeholder:text-brand-text-gray"
        ref={ref}
        {...props}
      >
        {/* <option key="no-checklist" value={null}>
          No Checklist Set
        </option> */}
        {checklistSets.map((set) => (
          <option key={set.id} value={set.id}>
            {set.name}
          </option>
        ))}
      </select>
    </div>
  )
})

ChecklistSetSelect.displayName = 'ChecklistSetSelect'

export default ChecklistSetSelect
