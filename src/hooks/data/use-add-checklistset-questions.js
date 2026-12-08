import { useMutation, useQueryClient } from '@tanstack/react-query'

import { checklistSetQuestionsMutationKeys } from '../../keys/mutations'
import { checklistSetQuestionsQueryKeys } from '../../keys/queries'
import { api } from '../../lib/axios'

export const useAddChecklistSetQuestions = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: checklistSetQuestionsMutationKeys.add(),
    mutationFn: async (data) => {
      const { data: createdChecklistSet } = await api.post(
        '/api/create/checklist-set-questions',
        data
      )
      return createdChecklistSet
    },

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: checklistSetQuestionsQueryKeys.getAllChecklistSetQuestions(),
      })
    },
  })
}
