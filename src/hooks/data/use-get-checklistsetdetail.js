import { useQuery } from '@tanstack/react-query'

import { checklistSetQueryKeys } from '../../keys/queries'
import { api } from '../../lib/axios'

export const useGetChecklistSetDetails = (checklistSetId) => {
  return useQuery({
    queryKey: checklistSetQueryKeys.getChecklistSetDetails(checklistSetId),
    queryFn: async () => {
      const { data: checklistSetDetails } = await api.get(
        `/maintenance/checklist-set-details/${checklistSetId}`
      )
      return checklistSetDetails
    },
  })
}
