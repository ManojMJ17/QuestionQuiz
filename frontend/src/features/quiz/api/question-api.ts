import { api } from '@/lib/axios'
import type { Question } from '@/types/api'

export async function getCategories(): Promise<string[]> {
  const { data } = await api.get<string[]>('/questionservice/question/categories')
  return data
}

export async function getQuestionsByCategory(category: string): Promise<Question[]> {
  const { data } = await api.get<Question[]>(
    `/questionservice/question/category/${encodeURIComponent(category)}`,
  )
  return data
}
