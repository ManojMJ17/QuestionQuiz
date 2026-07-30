import { useQuery } from '@tanstack/react-query'
import { getQuizzesByCategory } from '@/features/quiz/api/quiz-api'
import { quizKeys } from '@/features/quiz/api/query-keys'

export function useQuizzesByCategory(category: string) {
  return useQuery({
    queryKey: quizKeys.quizzesByCategory(category),
    queryFn: () => getQuizzesByCategory(category),
    enabled: Boolean(category),
  })
}
