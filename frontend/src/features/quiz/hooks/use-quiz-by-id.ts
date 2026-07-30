import { useQuery } from '@tanstack/react-query'
import { getQuizById } from '@/features/quiz/api/quiz-api'
import { quizKeys } from '@/features/quiz/api/query-keys'

export function useQuizById(quizId: number) {
  return useQuery({
    queryKey: quizKeys.quizById(quizId),
    queryFn: () => getQuizById(quizId),
    enabled: Number.isFinite(quizId),
  })
}
