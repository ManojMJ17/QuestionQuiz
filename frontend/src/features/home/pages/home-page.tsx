import { Link } from 'react-router-dom'
import { ArrowRightIcon, ListChecksIcon, TargetIcon, TimerIcon, TrophyIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { ErrorState } from '@/components/common/error-state'
import { EmptyState } from '@/components/common/empty-state'
import { useCategories } from '@/features/quiz/hooks/use-categories'
import { getCategoryIcon } from '@/features/quiz/lib/category-icons'
import { useDocumentTitle } from '@/hooks/use-document-title'

const STEPS = [
  {
    icon: ListChecksIcon,
    title: 'Pick a category',
    description: 'Choose from programming languages, databases, and computer science topics.',
  },
  {
    icon: TimerIcon,
    title: 'Take a timed quiz',
    description: 'Answer multiple-choice questions against the clock, at your own pace.',
  },
  {
    icon: TrophyIcon,
    title: 'See instant results',
    description: 'Get your score immediately and track how you improve over time.',
  },
]

function CategoryPreviewGrid() {
  const { data: categories, isPending, isError, refetch } = useCategories()

  if (isPending) {
    return (
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <Skeleton key={i} className="h-28" />
        ))}
      </div>
    )
  }

  if (isError) {
    return <ErrorState description="Couldn't load categories from the server." onRetry={() => refetch()} />
  }

  if (categories.length === 0) {
    return <EmptyState title="No categories yet" description="Check back once questions have been added." />
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {categories.slice(0, 8).map((category) => {
        const Icon = getCategoryIcon(category)
        return (
          <Link key={category} to={`/categories/${encodeURIComponent(category)}/quizzes`}>
            <Card className="h-full transition-colors hover:border-primary/50 hover:bg-accent/40">
              <CardContent className="flex flex-col items-center gap-3 p-6 text-center">
                <div className="flex size-11 items-center justify-center rounded-full bg-accent">
                  <Icon className="size-5 text-accent-foreground" />
                </div>
                <span className="text-sm font-medium">{category}</span>
              </CardContent>
            </Card>
          </Link>
        )
      })}
    </div>
  )
}

export function HomePage() {
  useDocumentTitle('Home')

  return (
    <div className="flex flex-col">
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 -top-40 -z-10 flex justify-center blur-3xl"
        >
          <div className="aspect-[1155/678] w-[72rem] bg-gradient-to-tr from-primary/30 via-primary/10 to-transparent opacity-40" />
        </div>

        <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-4 py-24 text-center sm:py-32">
          <span className="animate-fade-in rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
            Free · No sign-up required
          </span>
          <h1 className="animate-slide-up text-4xl font-bold tracking-tight text-balance sm:text-6xl">
            Test your knowledge, one quiz at a time
          </h1>
          <p className="max-w-2xl animate-slide-up text-lg text-muted-foreground text-balance">
            QuizSphere serves up timed, multiple-choice quizzes across programming languages and
            computer science fundamentals — pick a category and see how you score.
          </p>
          <div className="flex animate-slide-up flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link to="/categories">
                Browse categories
                <ArrowRightIcon />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/about">Learn more</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-16">
        <div className="mb-8 flex flex-col gap-2 text-center">
          <h2 className="text-2xl font-semibold sm:text-3xl">Explore categories</h2>
          <p className="text-muted-foreground">Jump straight into a topic you want to practice.</p>
        </div>
        <CategoryPreviewGrid />
        <div className="mt-8 flex justify-center">
          <Button asChild variant="ghost">
            <Link to="/categories">
              View all categories
              <ArrowRightIcon />
            </Link>
          </Button>
        </div>
      </section>

      <section className="border-t border-border/60 bg-secondary/30">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <div className="mb-10 flex flex-col gap-2 text-center">
            <h2 className="text-2xl font-semibold sm:text-3xl">How it works</h2>
            <p className="text-muted-foreground">Three steps between you and your next high score.</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-3">
            {STEPS.map((step, i) => (
              <Card key={step.title} className="bg-background">
                <CardContent className="flex flex-col items-start gap-3 p-6">
                  <div className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <step.icon className="size-5" />
                  </div>
                  <span className="text-xs font-medium text-muted-foreground">Step {i + 1}</span>
                  <h3 className="font-semibold">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-20 text-center">
        <TargetIcon className="size-10 text-primary" />
        <h2 className="text-2xl font-semibold sm:text-3xl">Ready to put yourself to the test?</h2>
        <p className="max-w-md text-muted-foreground">
          Pick a category and start your first quiz in seconds — no account needed.
        </p>
        <Button asChild size="lg">
          <Link to="/categories">
            Start a quiz
            <ArrowRightIcon />
          </Link>
        </Button>
      </section>
    </div>
  )
}
