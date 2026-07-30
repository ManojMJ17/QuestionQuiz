import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createQuiz } from '@/features/quiz/api/quiz-api'
import { quizKeys } from '@/features/quiz/api/query-keys'
import type { CreateQuizRequest } from '@/types/api'

export function useCreateQuiz() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (request: CreateQuizRequest) => createQuiz(request),
    onSuccess: (quiz) => {
      if (quiz.category) {
        queryClient.invalidateQueries({ queryKey: quizKeys.quizzesByCategory(quiz.category) })
      }
    },
  })
}
