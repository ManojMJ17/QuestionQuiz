import { useMutation } from '@tanstack/react-query'
import { submitQuiz } from '@/features/quiz/api/quiz-api'
import type { QuizAnswer } from '@/types/api'

export function useSubmitQuiz() {
  return useMutation({
    mutationFn: ({ quizId, answers }: { quizId: number; answers: QuizAnswer[] }) =>
      submitQuiz(quizId, answers),
  })
}
