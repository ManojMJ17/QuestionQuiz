import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import { ArrowLeftIcon, ListChecksIcon, PlayIcon, TimerIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { ErrorState } from '@/components/common/error-state'
import { Spinner } from '@/components/common/spinner'
import { cn } from '@/lib/utils'
import { useQuizById } from '@/features/quiz/hooks/use-quiz-by-id'
import { useQuizQuestions } from '@/features/quiz/hooks/use-quiz-questions'
import { getCategoryIcon } from '@/features/quiz/lib/category-icons'
import { useQuizAttemptStore } from '@/store/quiz-attempt-store'
import { useDocumentTitle } from '@/hooks/use-document-title'

const PACE_OPTIONS = [
  { label: 'Relaxed', secondsPerQuestion: 60, description: '60s / question' },
  { label: 'Standard', secondsPerQuestion: 45, description: '45s / question' },
  { label: 'Speed', secondsPerQuestion: 30, description: '30s / question' },
]

export function StartQuizPage() {
  const { quizId: quizIdParam } = useParams<{ quizId: string }>()
  const quizId = Number(quizIdParam)
  const navigate = useNavigate()
  const [paceIndex, setPaceIndex] = useState(1)

  const { data: quiz, isPending, isError, refetch } = useQuizById(quizId)
  useDocumentTitle(quiz ? `Start: ${quiz.title}` : 'Start Quiz')
  const { data: questions, isFetching: questionsFetching, refetch: refetchQuestions } =
    useQuizQuestions(quizId)

  const startAttempt = useQuizAttemptStore((s) => s.startAttempt)

  const pace = PACE_OPTIONS[paceIndex]
  const questionCount = quiz?.questions.length ?? 0
  const totalSeconds = questionCount * pace.secondsPerQuestion

  async function handleBegin() {
    let loadedQuestions = questions
    if (!loadedQuestions || loadedQuestions.length === 0) {
      const result = await refetchQuestions()
      loadedQuestions = result.data
    }

    if (!quiz || !loadedQuestions || loadedQuestions.length === 0) {
      toast.error('Could not load questions for this quiz')
      return
    }

    startAttempt({
      quizId: quiz.id,
      quizTitle: quiz.title,
      category: quiz.category,
      questions: loadedQuestions,
      totalSeconds: loadedQuestions.length * pace.secondsPerQuestion,
    })
    navigate(`/quiz/${quiz.id}/attempt`)
  }

  if (isPending) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12">
        <Skeleton className="h-64" />
      </div>
    )
  }

  if (isError || !quiz) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12">
        <ErrorState
          title="Quiz not found"
          description="This quiz may have been removed, or the link is incorrect."
          onRetry={() => refetch()}
        />
      </div>
    )
  }

  const Icon = getCategoryIcon(quiz.category ?? '')

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <Link
        to={quiz.category ? `/categories/${encodeURIComponent(quiz.category)}/quizzes` : '/categories'}
        className="mb-6 inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeftIcon className="size-4" />
        Back
      </Link>

      <Card>
        <CardHeader className="items-center text-center">
          <div className="mb-2 flex size-14 items-center justify-center rounded-full bg-accent">
            <Icon className="size-7 text-accent-foreground" />
          </div>
          <CardTitle className="text-2xl">{quiz.title}</CardTitle>
          {quiz.category && <p className="text-sm text-muted-foreground">{quiz.category}</p>}
        </CardHeader>

        <CardContent className="flex flex-col gap-6">
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <ListChecksIcon className="size-4" />
            {questionCount} question{questionCount === 1 ? '' : 's'}
          </div>

          <div className="flex flex-col gap-2">
            <span className="flex items-center justify-center gap-1.5 text-sm font-medium">
              <TimerIcon className="size-4" />
              Pace
            </span>
            <div className="grid grid-cols-3 gap-2">
              {PACE_OPTIONS.map((option, i) => (
                <button
                  key={option.label}
                  type="button"
                  onClick={() => setPaceIndex(i)}
                  className={cn(
                    'flex flex-col items-center gap-0.5 rounded-md border px-3 py-2 text-sm transition-colors',
                    i === paceIndex
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-border text-muted-foreground hover:bg-accent',
                  )}
                >
                  <span className="font-medium">{option.label}</span>
                  <span className="text-xs">{option.description}</span>
                </button>
              ))}
            </div>
            <p className="text-center text-xs text-muted-foreground">
              Total time budget: {Math.round(totalSeconds / 60)} min {totalSeconds % 60}s
            </p>
          </div>

          <Button size="lg" className="w-full" onClick={handleBegin} disabled={questionsFetching}>
            {questionsFetching ? <Spinner /> : <PlayIcon />}
            Begin quiz
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
