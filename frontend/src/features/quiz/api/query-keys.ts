export const quizKeys = {
  categories: ['categories'] as const,
  quizzesByCategory: (category: string) => ['quizzes', 'category', category] as const,
  quizById: (quizId: number) => ['quiz', quizId] as const,
  questionsByCategory: (category: string) => ['questions', 'category', category] as const,
  quizQuestions: (quizId: number) => ['quiz', quizId, 'questions'] as const,
}
