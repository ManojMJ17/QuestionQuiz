import type { QuestionWrapper } from '@/types/api'

export interface QuizResultEntry {
  quizId: number
  quizTitle: string
  category: string | null
  score: number
  total: number
  timestamp: number
}

/** Shape passed via router state from the attempt page to the result page. */
export interface QuizResultLocationState {
  score: number
  total: number
  quizTitle: string
  category: string | null
  questions: QuestionWrapper[]
  answers: Record<number, string>
}
