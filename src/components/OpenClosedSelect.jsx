import { forwardRef } from 'react'

import InputLabel from './InputLabel'

const OpenClosedSelect = forwardRef((props, ref) => {
  return (
    <div className="flex flex-col gap-1 text-left">
      <InputLabel htmlFor="open">Open ?</InputLabel>

      <select
        id="open"
        className="rounded-lg border border-solid border-[#ECECEC] px-4 py-3 outline-brand-primary placeholder:text-sm placeholder:text-brand-text-gray"
        ref={ref}
        {...props}
      >
        <option value={true}>Yes</option>
        <option value={false}>No</option>
      </select>
    </div>
  )
})

OpenClosedSelect.displayName = 'OpenClosedSelect'

export default OpenClosedSelect
