import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { MedalIcon, Trash2Icon, TrophyIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { EmptyState } from '@/components/common/empty-state'
import { cn } from '@/lib/utils'
import { useLeaderboardStore } from '@/store/leaderboard-store'
import { useDocumentTitle } from '@/hooks/use-document-title'

const MEDAL_COLORS = ['text-amber-500', 'text-slate-400', 'text-amber-700']

export function LeaderboardPage() {
  useDocumentTitle('Leaderboard')
  const results = useLeaderboardStore((s) => s.results)
  const clear = useLeaderboardStore((s) => s.clear)
  const [confirmOpen, setConfirmOpen] = useState(false)

  const ranked = useMemo(
    () =>
      [...results].sort((a, b) => {
        const percentDiff = b.score / b.total - a.score / a.total
        if (percentDiff !== 0) return percentDiff
        return b.timestamp - a.timestamp
      }),
    [results],
  )

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <div className="mb-8 flex items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold">Leaderboard</h1>
          <p className="text-muted-foreground">Your best quiz attempts on this device.</p>
        </div>
        {ranked.length > 0 && (
          <Button variant="outline" size="sm" onClick={() => setConfirmOpen(true)}>
            <Trash2Icon />
            Clear history
          </Button>
        )}
      </div>

      {ranked.length === 0 ? (
        <EmptyState
          icon={TrophyIcon}
          title="No quiz attempts yet"
          description="Complete a quiz to see your score show up here."
          action={
            <Button asChild>
              <Link to="/categories">Take a quiz</Link>
            </Button>
          }
        />
      ) : (
        <div className="flex flex-col gap-3">
          {ranked.map((entry, i) => {
            const percent = Math.round((entry.score / entry.total) * 100)
            return (
              <Card key={`${entry.quizId}-${entry.timestamp}`}>
                <CardContent className="flex items-center gap-4 p-4">
                  <div className="flex size-9 shrink-0 items-center justify-center">
                    {i < 3 ? (
                      <MedalIcon className={cn('size-6', MEDAL_COLORS[i])} />
                    ) : (
                      <span className="text-sm font-medium text-muted-foreground">#{i + 1}</span>
                    )}
                  </div>

                  <div className="flex-1">
                    <p className="font-medium">{entry.quizTitle}</p>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                      {entry.category && <Badge variant="secondary">{entry.category}</Badge>}
                      <span>{new Date(entry.timestamp).toLocaleString()}</span>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-lg font-semibold tabular-nums">{percent}%</p>
                    <p className="text-xs text-muted-foreground">
                      {entry.score}/{entry.total}
                    </p>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}

      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Clear leaderboard history?</DialogTitle>
            <DialogDescription>
              This removes all {ranked.length} recorded attempt{ranked.length === 1 ? '' : 's'} from this
              device. This can't be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setConfirmOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                clear()
                setConfirmOpen(false)
              }}
            >
              Clear history
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
