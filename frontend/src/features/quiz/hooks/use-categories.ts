import { useQuery } from '@tanstack/react-query'
import { getCategories } from '@/features/quiz/api/question-api'
import { quizKeys } from '@/features/quiz/api/query-keys'

export function useCategories() {
  return useQuery({
    queryKey: quizKeys.categories,
    queryFn: getCategories,
  })
}
