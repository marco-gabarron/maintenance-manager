import { useQuery } from '@tanstack/react-query'

import { checklistSetQueryKeys } from '../../keys/queries'
import { api } from '../../lib/axios'

export const useGetChecklistSets = () => {
  return useQuery({
    queryKey: checklistSetQueryKeys.getAllChecklistSets(),
    queryFn: async () => {
      const { data: checklistSets } = await api.get(
        '/maintenance/checklist-sets'
      )
      return checklistSets
    },
  })
}
