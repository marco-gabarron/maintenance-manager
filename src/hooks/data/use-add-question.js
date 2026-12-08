import { useMutation, useQueryClient } from '@tanstack/react-query'

import { QuestionMutationKeys } from '../../keys/mutations'
import { checklistSetQuestionsQueryKeys } from '../../keys/queries'
import { api } from '../../lib/axios'

export const useAddQuestion = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: QuestionMutationKeys.add(),
    mutationFn: async (data) => {
      const { data: createdQuestion } = await api.post(
        '/api/create/question',
        data
      )
      return createdQuestion[0]
    },

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: checklistSetQuestionsQueryKeys.getAllChecklistSetQuestions(),
      })
    },
  })
}
