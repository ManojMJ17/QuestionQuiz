import { useQuery } from '@tanstack/react-query'
import { getQuizQuestions } from '@/features/quiz/api/quiz-api'
import { quizKeys } from '@/features/quiz/api/query-keys'

export function useQuizQuestions(quizId: number) {
  return useQuery({
    queryKey: quizKeys.quizQuestions(quizId),
    queryFn: () => getQuizQuestions(quizId),
    enabled: Number.isFinite(quizId),
    staleTime: Infinity,
  })
}
