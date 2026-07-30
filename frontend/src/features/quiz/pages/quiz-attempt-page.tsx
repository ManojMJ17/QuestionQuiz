import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import { AlertTriangleIcon, ArrowLeftIcon, ArrowRightIcon, FlagIcon, TimerIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Spinner } from '@/components/common/spinner'
import { EmptyState } from '@/components/common/empty-state'
import { cn } from '@/lib/utils'
import { useQuizAttemptStore } from '@/store/quiz-attempt-store'
import { useSubmitQuiz } from '@/features/quiz/hooks/use-submit-quiz'
import { useDocumentTitle } from '@/hooks/use-document-title'
import type { QuizAnswer } from '@/types/api'

function formatTime(totalSeconds: number) {
  const m = Math.floor(totalSeconds / 60)
  const s = totalSeconds % 60
  return `${m}:${s.toString().padStart(2, '0')}`
}

export function QuizAttemptPage() {
  const { quizId: quizIdParam } = useParams<{ quizId: string }>()
  const urlQuizId = Number(quizIdParam)
  const navigate = useNavigate()

  const quizId = useQuizAttemptStore((s) => s.quizId)
  const quizTitle = useQuizAttemptStore((s) => s.quizTitle)
  useDocumentTitle(quizTitle || 'Quiz Attempt')
  const category = useQuizAttemptStore((s) => s.category)
  const questions = useQuizAttemptStore((s) => s.questions)
  const currentIndex = useQuizAttemptStore((s) => s.currentIndex)
  const answers = useQuizAttemptStore((s) => s.answers)
  const remainingSeconds = useQuizAttemptStore((s) => s.remainingSeconds)
  const selectAnswer = useQuizAttemptStore((s) => s.selectAnswer)
  const goToQuestion = useQuizAttemptStore((s) => s.goToQuestion)
  const nextQuestion = useQuizAttemptStore((s) => s.nextQuestion)
  const prevQuestion = useQuizAttemptStore((s) => s.prevQuestion)
  const tick = useQuizAttemptStore((s) => s.tick)
  const reset = useQuizAttemptStore((s) => s.reset)

  const submitQuiz = useSubmitQuiz()
  const [confirmOpen, setConfirmOpen] = useState(false)
  const hasAutoSubmitted = useRef(false)

  const sessionValid = quizId === urlQuizId && questions.length > 0

  useEffect(() => {
    if (!sessionValid || submitQuiz.isPending) return
    const interval = setInterval(tick, 1000)
    return () => clearInterval(interval)
  }, [sessionValid, submitQuiz.isPending, tick])

  function submitAttempt(auto: boolean) {
    if (submitQuiz.isPending) return

    const answerPayload: QuizAnswer[] = questions.map((q) => ({
      id: q.id,
      response: answers[q.id] ?? '',
    }))

    submitQuiz.mutate(
      { quizId: urlQuizId, answers: answerPayload },
      {
        onSuccess: (score) => {
          if (auto) toast.message("Time's up!", { description: 'Your answers were submitted automatically.' })
          navigate(`/quiz/${urlQuizId}/result`, {
            state: {
              score,
              total: questions.length,
              quizTitle,
              category,
              questions,
              answers,
            },
            replace: true,
          })
          reset()
        },
        onError: (error) => {
          toast.error('Could not submit quiz', { description: error.message })
        },
      },
    )
  }

  useEffect(() => {
    if (sessionValid && remainingSeconds === 0 && !hasAutoSubmitted.current && !submitQuiz.isPending) {
      hasAutoSubmitted.current = true
      submitAttempt(true)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remainingSeconds, sessionValid, submitQuiz.isPending])

  if (!sessionValid) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12">
        <EmptyState
          icon={AlertTriangleIcon}
          title="No active quiz session"
          description="Start the quiz again to begin a fresh attempt."
          action={
            <Button asChild>
              <Link to={`/quiz/${urlQuizId}/start`}>Go to quiz start</Link>
            </Button>
          }
        />
      </div>
    )
  }

  const question = questions[currentIndex]
  const answeredCount = Object.keys(answers).length
  const progressPercent = (answeredCount / questions.length) * 100
  const isLast = currentIndex === questions.length - 1
  const isLowTime = remainingSeconds <= 30

  const options = [question.option1, question.option2, question.option3, question.option4]

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <div className="mb-6 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-semibold">{quizTitle}</h1>
            <p className="text-xs text-muted-foreground">
              Question {currentIndex + 1} of {questions.length}
            </p>
          </div>
          <div
            className={cn(
              'flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-sm font-medium tabular-nums',
              isLowTime ? 'border-destructive/40 text-destructive animate-pulse' : 'border-border',
            )}
          >
            <TimerIcon className="size-4" />
            {formatTime(remainingSeconds)}
          </div>
        </div>
        <Progress value={progressPercent} />
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        {questions.map((q, i) => {
          const isAnswered = answers[q.id] !== undefined
          const isCurrent = i === currentIndex
          return (
            <button
              key={q.id}
              type="button"
              onClick={() => goToQuestion(i)}
              aria-label={`Go to question ${i + 1}`}
              className={cn(
                'flex size-8 items-center justify-center rounded-full border text-xs font-medium transition-colors',
                isCurrent && 'border-primary bg-primary text-primary-foreground',
                !isCurrent && isAnswered && 'border-primary/40 bg-primary/10 text-primary',
                !isCurrent && !isAnswered && 'border-border text-muted-foreground hover:bg-accent',
              )}
            >
              {i + 1}
            </button>
          )
        })}
      </div>

      <Card className="animate-fade-in">
        <CardContent className="flex flex-col gap-6 p-6">
          <h2 className="text-lg font-medium">{question.questionTitle}</h2>

          <RadioGroup
            value={answers[question.id] ?? ''}
            onValueChange={(value) => selectAnswer(question.id, value)}
          >
            {options.map((option, i) => {
              const optionId = `q${question.id}-opt${i}`
              const isSelected = answers[question.id] === option
              return (
                <label
                  key={optionId}
                  htmlFor={optionId}
                  className={cn(
                    'flex cursor-pointer items-center gap-3 rounded-md border px-4 py-3 text-sm transition-colors',
                    isSelected ? 'border-primary bg-primary/5' : 'border-border hover:bg-accent',
                  )}
                >
                  <RadioGroupItem value={option} id={optionId} />
                  {option}
                </label>
              )
            })}
          </RadioGroup>
        </CardContent>
      </Card>

      <div className="mt-6 flex items-center justify-between gap-3">
        <Button variant="outline" onClick={prevQuestion} disabled={currentIndex === 0}>
          <ArrowLeftIcon />
          Previous
        </Button>

        <div className="flex items-center gap-3">
          <Button variant="secondary" onClick={() => setConfirmOpen(true)}>
            <FlagIcon />
            Finish
          </Button>
          {!isLast && (
            <Button onClick={nextQuestion}>
              Next
              <ArrowRightIcon />
            </Button>
          )}
        </div>
      </div>

      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Finish quiz?</DialogTitle>
            <DialogDescription>
              You've answered {answeredCount} of {questions.length} questions.
              {answeredCount < questions.length &&
                ' Unanswered questions will be marked incorrect.'}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setConfirmOpen(false)}>
              Keep going
            </Button>
            <Button
              onClick={() => {
                setConfirmOpen(false)
                submitAttempt(false)
              }}
              disabled={submitQuiz.isPending}
            >
              {submitQuiz.isPending && <Spinner />}
              Submit quiz
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
