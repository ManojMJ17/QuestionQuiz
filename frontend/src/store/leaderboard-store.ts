import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { QuizResultEntry } from '@/features/quiz/types'

interface LeaderboardState {
  results: QuizResultEntry[]
  addResult: (entry: QuizResultEntry) => void
  clear: () => void
}

export const useLeaderboardStore = create<LeaderboardState>()(
  persist(
    (set) => ({
      results: [],
      addResult: (entry) => set((state) => ({ results: [entry, ...state.results].slice(0, 100) })),
      clear: () => set({ results: [] }),
    }),
    { name: 'quizsphere-leaderboard' },
  ),
)
