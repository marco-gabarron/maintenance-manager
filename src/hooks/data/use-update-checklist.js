import { useMutation, useQueryClient } from '@tanstack/react-query'

import { checklistMutationKeys } from '../../keys/mutations'
import { checklistQueryKeys, defectsQueryKeys } from '../../keys/queries'
import { api } from '../../lib/axios'

export const useUpdateChecklist = (checklistId) => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: checklistMutationKeys.update(checklistId),
    mutationFn: async (data) => {
      const { data: updatedChecklist } = await api.patch(
        `/api/update/checklist/${checklistId}`,
        {
          open: data?.open,
          corrective_action: data?.corrective_action,
        }
      )
      queryClient.setQueryData(
        checklistQueryKeys.getChecklists(),
        (oldChecklists) => {
          return oldChecklists?.map((oldChecklist) => {
            if (oldChecklist.id === checklistId) {
              return { ...oldChecklist, ...updatedChecklist }
            }
            return oldChecklist
          })
        }
      )
      queryClient.setQueryData(defectsQueryKeys.getDefects(), (oldDefects) =>
        oldDefects?.map((oldDefect) => {
          if (oldDefect.id === checklistId) {
            return { ...oldDefect, ...updatedChecklist }
          }
          return oldDefect
        })
      )
      queryClient.setQueryData(
        checklistQueryKeys.getChecklist(checklistId),
        (oldChecklist) =>
          oldChecklist
            ? { ...oldChecklist, ...updatedChecklist }
            : updatedChecklist
      )
    },
  })
}
