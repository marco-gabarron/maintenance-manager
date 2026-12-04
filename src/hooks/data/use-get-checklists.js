import { useQuery } from '@tanstack/react-query'

import { checklistQueryKeys } from '../../keys/queries'
import { api } from '../../lib/axios'

export const useGetChecklists = () => {
  return useQuery({
    queryKey: checklistQueryKeys.getChecklists(),
    queryFn: async () => {
      const { data: checklists } = await api.get(`/maintenance/checklists`)
      return checklists
    },
  })
}

export const useGetChecklist = (checklistId) => {
  return useQuery({
    queryKey: checklistQueryKeys.getChecklist(checklistId),
    queryFn: async () => {
      const { data: checklist } = await api.get(
        `/maintenance/checklist-detail/${checklistId}`
      )
      return checklist
    },
  })
}
