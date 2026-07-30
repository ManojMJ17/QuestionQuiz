import { useQuery } from '@tanstack/react-query'
import { getQuestionsByCategory } from '@/features/quiz/api/question-api'
import { quizKeys } from '@/features/quiz/api/query-keys'

export function useQuestionsByCategory(category: string) {
  return useQuery({
    queryKey: quizKeys.questionsByCategory(category),
    queryFn: () => getQuestionsByCategory(category),
    enabled: Boolean(category),
  })
}
