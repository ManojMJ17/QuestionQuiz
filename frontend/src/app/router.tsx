import { lazy, Suspense } from 'react'
import { createBrowserRouter } from 'react-router-dom'
import { AppLayout } from '@/components/layout/app-layout'
import { RouteErrorBoundary } from '@/components/common/route-error-boundary'
import { LoadingPage } from '@/components/common/loading-page'

const HomePage = lazy(() => import('@/features/home/pages/home-page').then((m) => ({ default: m.HomePage })))
const CategoriesPage = lazy(() =>
  import('@/features/categories/pages/categories-page').then((m) => ({ default: m.CategoriesPage })),
)
const AvailableQuizzesPage = lazy(() =>
  import('@/features/quiz/pages/available-quizzes-page').then((m) => ({
    default: m.AvailableQuizzesPage,
  })),
)
const StartQuizPage = lazy(() =>
  import('@/features/quiz/pages/start-quiz-page').then((m) => ({ default: m.StartQuizPage })),
)
const QuizAttemptPage = lazy(() =>
  import('@/features/quiz/pages/quiz-attempt-page').then((m) => ({ default: m.QuizAttemptPage })),
)
const QuizResultPage = lazy(() =>
  import('@/features/quiz/pages/quiz-result-page').then((m) => ({ default: m.QuizResultPage })),
)
const LeaderboardPage = lazy(() =>
  import('@/features/leaderboard/pages/leaderboard-page').then((m) => ({ default: m.LeaderboardPage })),
)
const AboutPage = lazy(() => import('@/features/about/pages/about-page').then((m) => ({ default: m.AboutPage })))
const NotFoundPage = lazy(() =>
  import('@/features/not-found/pages/not-found-page').then((m) => ({ default: m.NotFoundPage })),
)

function withSuspense(element: React.ReactNode) {
  return <Suspense fallback={<LoadingPage />}>{element}</Suspense>
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    errorElement: <RouteErrorBoundary />,
    children: [
      { index: true, element: withSuspense(<HomePage />) },
      { path: 'categories', element: withSuspense(<CategoriesPage />) },
      { path: 'categories/:category/quizzes', element: withSuspense(<AvailableQuizzesPage />) },
      { path: 'quiz/:quizId/start', element: withSuspense(<StartQuizPage />) },
      { path: 'quiz/:quizId/attempt', element: withSuspense(<QuizAttemptPage />) },
      { path: 'quiz/:quizId/result', element: withSuspense(<QuizResultPage />) },
      { path: 'leaderboard', element: withSuspense(<LeaderboardPage />) },
      { path: 'about', element: withSuspense(<AboutPage />) },
      { path: '*', element: withSuspense(<NotFoundPage />) },
    ],
  },
])
