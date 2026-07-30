import { useEffect, useRef } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { CheckIcon, HomeIcon, ListChecksIcon, RotateCcwIcon, TrophyIcon, XIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Skeleton } from '@/components/ui/skeleton'
import { EmptyState } from '@/components/common/empty-state'
import { cn } from '@/lib/utils'
import { useQuestionsByCategory } from '@/features/quiz/hooks/use-questions-by-category'
import { useLeaderboardStore } from '@/store/leaderboard-store'
import { useDocumentTitle } from '@/hooks/use-document-title'
import type { QuizResultLocationState } from '@/features/quiz/types'

function getPerformanceMessage(percent: number) {
  if (percent >= 80) return { message: 'Excellent work!', tone: 'text-success' }
  if (percent >= 60) return { message: 'Good job!', tone: 'text-primary' }
  if (percent >= 40) return { message: 'Not bad — keep practicing!', tone: 'text-warning' }
  return { message: 'Keep at it, practice makes perfect.', tone: 'text-muted-foreground' }
}

function AnswerReview({ category, state }: { category: string; state: QuizResultLocationState }) {
  const { data: fullQuestions, isPending } = useQuestionsByCategory(category)

  if (isPending) {
    return (
      <div className="flex flex-col gap-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="h-16" />
        ))}
      </div>
    )
  }

  const byId = new Map(fullQuestions?.map((q) => [q.id, q]))

  return (
    <div className="flex flex-col gap-3">
      {state.questions.map((q) => {
        const full = byId.get(q.id)
        const userAnswer = state.answers[q.id]
        const isCorrect = full ? userAnswer === full.rightAnswer : undefined

        return (
          <Card key={q.id} className={cn(isCorrect === false && 'border-destructive/30')}>
            <CardContent className="flex items-start gap-3 p-4">
              {isCorrect === true && (
                <div className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-success/15 text-success">
                  <CheckIcon className="size-3.5" />
                </div>
              )}
              {isCorrect === false && (
                <div className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-destructive/15 text-destructive">
                  <XIcon className="size-3.5" />
                </div>
              )}
              <div className="flex flex-col gap-1 text-sm">
                <p className="font-medium">{q.questionTitle}</p>
                <p className="text-muted-foreground">
                  Your answer: <span className="text-foreground">{userAnswer || 'No answer'}</span>
                </p>
                {isCorrect === false && full && (
                  <p className="text-success">Correct answer: {full.rightAnswer}</p>
                )}
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}

export function QuizResultPage() {
  useDocumentTitle('Quiz Result')
  const location = useLocation()
  const { quizId: quizIdParam } = useParams<{ quizId: string }>()
  const state = location.state as QuizResultLocationState | undefined
  const addResult = useLeaderboardStore((s) => s.addResult)
  const hasRecorded = useRef(false)

  useEffect(() => {
    if (!state || hasRecorded.current) return
    hasRecorded.current = true
    addResult({
      quizId: Number(quizIdParam),
      quizTitle: state.quizTitle,
      category: state.category,
      score: state.score,
      total: state.total,
      timestamp: Date.now(),
    })
  }, [state, quizIdParam, addResult])

  if (!state) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12">
        <EmptyState
          icon={ListChecksIcon}
          title="No result to show"
          description="Take a quiz first to see your results here."
          action={
            <Button asChild>
              <Link to="/categories">Browse categories</Link>
            </Button>
          }
        />
      </div>
    )
  }

  const percent = state.total > 0 ? Math.round((state.score / state.total) * 100) : 0
  const performance = getPerformanceMessage(percent)
  const retryLink = state.category
    ? `/categories/${encodeURIComponent(state.category)}/quizzes`
    : '/categories'

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <Card className="animate-slide-up">
        <CardContent className="flex flex-col items-center gap-6 p-8 text-center">
          <div className="flex size-16 items-center justify-center rounded-full bg-primary/10 text-primary">
            <TrophyIcon className="size-8" />
          </div>

          <div>
            <p className="text-sm text-muted-foreground">{state.quizTitle}</p>
            <p className="text-5xl font-bold tabular-nums">{percent}%</p>
            <p className={cn('mt-1 font-medium', performance.tone)}>{performance.message}</p>
          </div>

          <div className="w-full max-w-xs">
            <Progress value={percent} />
            <p className="mt-2 text-sm text-muted-foreground">
              {state.score} out of {state.total} correct
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild>
              <Link to={retryLink}>
                <RotateCcwIcon />
                Try another quiz
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/leaderboard">
                <TrophyIcon />
                View leaderboard
              </Link>
            </Button>
            <Button asChild variant="ghost">
              <Link to="/">
                <HomeIcon />
                Home
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>

      {state.category && (
        <div className="mt-10">
          <h2 className="mb-4 text-lg font-semibold">Review your answers</h2>
          <AnswerReview category={state.category} state={state} />
        </div>
      )}
    </div>
  )
}
