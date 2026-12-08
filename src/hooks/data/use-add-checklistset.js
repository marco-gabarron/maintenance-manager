import { useMutation, useQueryClient } from '@tanstack/react-query'

import { checklistSetMutationKeys } from '../../keys/mutations'
import { checklistSetQueryKeys } from '../../keys/queries'
import { api } from '../../lib/axios'

export const useAddChecklistSet = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: checklistSetMutationKeys.add(),
    mutationFn: async (data) => {
      const { data: createdChecklistSet } = await api.post(
        '/api/create/checklist-set',
        data
      )
      return createdChecklistSet[0]
    },

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: checklistSetQueryKeys.getAllChecklistSets(),
      })
    },
  })
}
