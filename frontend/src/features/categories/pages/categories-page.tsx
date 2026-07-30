import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRightIcon, SearchIcon } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { EmptyState } from '@/components/common/empty-state'
import { ErrorState } from '@/components/common/error-state'
import { useCategories } from '@/features/quiz/hooks/use-categories'
import { getCategoryIcon } from '@/features/quiz/lib/category-icons'
import { useDocumentTitle } from '@/hooks/use-document-title'

export function CategoriesPage() {
  useDocumentTitle('Quiz Categories')
  const [search, setSearch] = useState('')
  const { data: categories, isPending, isError, refetch } = useCategories()

  const filtered = useMemo(() => {
    if (!categories) return []
    const q = search.trim().toLowerCase()
    if (!q) return categories
    return categories.filter((c) => c.toLowerCase().includes(q))
  }, [categories, search])

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="mb-8 flex flex-col gap-2">
        <h1 className="text-3xl font-bold">Quiz Categories</h1>
        <p className="text-muted-foreground">Pick a topic to see the quizzes available for it.</p>
      </div>

      <div className="relative mb-8 max-w-sm">
        <SearchIcon className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search categories..."
          className="h-10 w-full rounded-md border border-input bg-background pl-9 pr-3 text-sm outline-none ring-offset-background placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
        />
      </div>

      {isPending && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton key={i} className="h-28" />
          ))}
        </div>
      )}

      {isError && (
        <ErrorState description="Couldn't load categories from the server." onRetry={() => refetch()} />
      )}

      {!isPending && !isError && filtered.length === 0 && (
        <EmptyState
          title={search ? 'No matching categories' : 'No categories yet'}
          description={
            search ? `Nothing matches "${search}".` : 'Check back once questions have been added.'
          }
        />
      )}

      {!isPending && !isError && filtered.length > 0 && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {filtered.map((category) => {
            const Icon = getCategoryIcon(category)
            return (
              <Link key={category} to={`/categories/${encodeURIComponent(category)}/quizzes`}>
                <Card className="group h-full transition-colors hover:border-primary/50 hover:bg-accent/40">
                  <CardContent className="flex flex-col items-center gap-3 p-6 text-center">
                    <div className="flex size-11 items-center justify-center rounded-full bg-accent">
                      <Icon className="size-5 text-accent-foreground" />
                    </div>
                    <span className="text-sm font-medium">{category}</span>
                    <span className="flex items-center gap-1 text-xs text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100">
                      Explore <ArrowRightIcon className="size-3" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}
