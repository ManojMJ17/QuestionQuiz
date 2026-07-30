import { useNavigate, useParams, Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { ArrowLeftIcon, ListChecksIcon, PlayIcon, PlusIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Skeleton } from '@/components/ui/skeleton'
import { EmptyState } from '@/components/common/empty-state'
import { ErrorState } from '@/components/common/error-state'
import { Spinner } from '@/components/common/spinner'
import { useQuizzesByCategory } from '@/features/quiz/hooks/use-quizzes-by-category'
import { useQuestionsByCategory } from '@/features/quiz/hooks/use-questions-by-category'
import { useCreateQuiz } from '@/features/quiz/hooks/use-create-quiz'
import { getCategoryIcon } from '@/features/quiz/lib/category-icons'
import { useDocumentTitle } from '@/hooks/use-document-title'
import type { Quiz } from '@/types/api'

interface CreateQuizFormValues {
  title: string
  numOfQuestions: number
}

function CreateQuizCard({ category, availableCount }: { category: string; availableCount: number }) {
  const navigate = useNavigate()
  const createQuiz = useCreateQuiz()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateQuizFormValues>({
    defaultValues: { title: `${category} Quiz`, numOfQuestions: Math.min(5, availableCount || 5) },
  })

  const onSubmit = handleSubmit((values) => {
    createQuiz.mutate(
      { categoryName: category, title: values.title, numOfQuestions: Number(values.numOfQuestions) },
      {
        onSuccess: (quiz) => {
          toast.success('Quiz created', { description: `"${quiz.title}" is ready to go.` })
          navigate(`/quiz/${quiz.id}/start`)
        },
        onError: (error) => {
          toast.error('Could not create quiz', { description: error.message })
        },
      },
    )
  })

  return (
    <Card className="border-dashed">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <PlusIcon className="size-4 text-primary" />
          Create a new quiz
        </CardTitle>
      </CardHeader>
      <form onSubmit={onSubmit}>
        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="title">Quiz title</Label>
            <input
              id="title"
              type="text"
              className="h-10 rounded-md border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
              {...register('title', { required: 'A title is required' })}
            />
            {errors.title && <p className="text-xs text-destructive">{errors.title.message}</p>}
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="numOfQuestions">Number of questions</Label>
            <input
              id="numOfQuestions"
              type="number"
              min={1}
              max={availableCount || undefined}
              className="h-10 rounded-md border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
              {...register('numOfQuestions', {
                required: true,
                valueAsNumber: true,
                min: { value: 1, message: 'At least 1 question' },
                max: availableCount
                  ? { value: availableCount, message: `Only ${availableCount} available` }
                  : undefined,
              })}
            />
            {errors.numOfQuestions && (
              <p className="text-xs text-destructive">{errors.numOfQuestions.message}</p>
            )}
            {availableCount > 0 && (
              <p className="text-xs text-muted-foreground">{availableCount} questions available</p>
            )}
          </div>
        </CardContent>
        <CardFooter>
          <Button type="submit" className="w-full" disabled={createQuiz.isPending || availableCount === 0}>
            {createQuiz.isPending && <Spinner />}
            Create quiz
          </Button>
        </CardFooter>
      </form>
    </Card>
  )
}

function QuizCard({ quiz }: { quiz: Quiz }) {
  return (
    <Card className="flex h-full flex-col transition-colors hover:border-primary/50">
      <CardHeader>
        <CardTitle className="text-base">{quiz.title}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-1 items-center gap-2 text-sm text-muted-foreground">
        <ListChecksIcon className="size-4" />
        {quiz.questions.length} question{quiz.questions.length === 1 ? '' : 's'}
      </CardContent>
      <CardFooter>
        <Button asChild className="w-full">
          <Link to={`/quiz/${quiz.id}/start`}>
            <PlayIcon />
            Start quiz
          </Link>
        </Button>
      </CardFooter>
    </Card>
  )
}

export function AvailableQuizzesPage() {
  const { category = '' } = useParams<{ category: string }>()
  const decodedCategory = decodeURIComponent(category)
  const Icon = getCategoryIcon(decodedCategory)

  const {
    data: quizzes,
    isPending: quizzesPending,
    isError: quizzesError,
    refetch: refetchQuizzes,
  } = useQuizzesByCategory(decodedCategory)

  const { data: questions } = useQuestionsByCategory(decodedCategory)

  useDocumentTitle(`${decodedCategory} Quizzes`)

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <Link
        to="/categories"
        className="mb-6 inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeftIcon className="size-4" />
        All categories
      </Link>

      <div className="mb-8 flex items-center gap-3">
        <div className="flex size-12 items-center justify-center rounded-full bg-accent">
          <Icon className="size-6 text-accent-foreground" />
        </div>
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">{decodedCategory}</h1>
          <p className="text-sm text-muted-foreground">
            {questions ? `${questions.length} questions in this category` : 'Loading question bank...'}
          </p>
        </div>
      </div>

      {quizzesPending && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-44" />
          ))}
        </div>
      )}

      {quizzesError && (
        <ErrorState
          description="Couldn't load quizzes for this category."
          onRetry={() => refetchQuizzes()}
        />
      )}

      {!quizzesPending && !quizzesError && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {quizzes.length === 0 && (
            <div className="sm:col-span-2 lg:col-span-2">
              <EmptyState
                icon={ListChecksIcon}
                title="No quizzes yet in this category"
                description="Be the first to create one using the form on the right."
              />
            </div>
          )}
          {quizzes.map((quiz) => (
            <QuizCard key={quiz.id} quiz={quiz} />
          ))}
          <CreateQuizCard category={decodedCategory} availableCount={questions?.length ?? 0} />
        </div>
      )}
    </div>
  )
}
