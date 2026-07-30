import { create } from 'zustand'
import type { QuestionWrapper } from '@/types/api'

interface StartAttemptInput {
  quizId: number
  quizTitle: string
  category: string | null
  questions: QuestionWrapper[]
  totalSeconds: number
}

interface QuizAttemptState {
  quizId: number | null
  quizTitle: string
  category: string | null
  questions: QuestionWrapper[]
  currentIndex: number
  answers: Record<number, string>
  totalSeconds: number
  remainingSeconds: number

  startAttempt: (input: StartAttemptInput) => void
  selectAnswer: (questionId: number, value: string) => void
  goToQuestion: (index: number) => void
  nextQuestion: () => void
  prevQuestion: () => void
  tick: () => void
  reset: () => void
}

const initialState = {
  quizId: null as number | null,
  quizTitle: '',
  category: null as string | null,
  questions: [] as QuestionWrapper[],
  currentIndex: 0,
  answers: {} as Record<number, string>,
  totalSeconds: 0,
  remainingSeconds: 0,
}

export const useQuizAttemptStore = create<QuizAttemptState>((set, get) => ({
  ...initialState,

  startAttempt: ({ quizId, quizTitle, category, questions, totalSeconds }) =>
    set({
      quizId,
      quizTitle,
      category,
      questions,
      totalSeconds,
      remainingSeconds: totalSeconds,
      currentIndex: 0,
      answers: {},
    }),

  selectAnswer: (questionId, value) =>
    set((state) => ({ answers: { ...state.answers, [questionId]: value } })),

  goToQuestion: (index) =>
    set((state) => ({
      currentIndex: Math.min(Math.max(index, 0), Math.max(state.questions.length - 1, 0)),
    })),

  nextQuestion: () => get().goToQuestion(get().currentIndex + 1),
  prevQuestion: () => get().goToQuestion(get().currentIndex - 1),

  tick: () => set((state) => ({ remainingSeconds: Math.max(state.remainingSeconds - 1, 0) })),

  reset: () => set(initialState),
}))
