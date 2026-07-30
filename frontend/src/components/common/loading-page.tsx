import { Spinner } from '@/components/common/spinner'

export function LoadingPage() {
  return (
    <div className="flex min-h-[60svh] items-center justify-center">
      <Spinner className="size-6 text-muted-foreground" />
    </div>
  )
}
