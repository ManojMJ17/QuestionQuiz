import { api } from '@/lib/axios'
import type { CreateQuizRequest, Quiz, QuestionWrapper, QuizAnswer } from '@/types/api'

export async function getAllQuizzes(): Promise<Quiz[]> {
  const { data } = await api.get<Quiz[]>('/quizservice/quiz/all')
  return data
}

export async function getQuizzesByCategory(category: string): Promise<Quiz[]> {
  const { data } = await api.get<Quiz[]>(`/quizservice/quiz/category/${encodeURIComponent(category)}`)
  return data
}

export async function getQuizById(quizId: number): Promise<Quiz> {
  const { data } = await api.get<Quiz>(`/quizservice/quiz/${quizId}`)
  return data
}

export async function createQuiz(request: CreateQuizRequest): Promise<Quiz> {
  const { data } = await api.post<Quiz>('/quizservice/quiz/create', request)
  return data
}

export async function getQuizQuestions(quizId: number): Promise<QuestionWrapper[]> {
  const { data } = await api.get<QuestionWrapper[]>(`/quizservice/quiz/getQuestions/${quizId}`)
  return data
}

export async function submitQuiz(quizId: number, answers: QuizAnswer[]): Promise<number> {
  const { data } = await api.post<number>(`/quizservice/quiz/submit/${quizId}`, answers)
  return data
}
