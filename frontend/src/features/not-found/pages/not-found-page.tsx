import { Link } from 'react-router-dom'
import { CompassIcon } from 'lucide-react'
import { useDocumentTitle } from '@/hooks/use-document-title'

export function NotFoundPage() {
  useDocumentTitle('Page Not Found')

  return (
    <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-4 px-4 py-24 text-center">
      <CompassIcon className="size-12 text-muted-foreground" />
      <h1 className="text-4xl font-bold">404</h1>
      <p className="max-w-sm text-muted-foreground">
        We couldn't find the page you're looking for. It may have been moved or doesn't exist.
      </p>
      <Link
        to="/"
        className="mt-2 inline-flex h-10 items-center justify-center rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:opacity-90"
      >
        Back to Home
      </Link>
    </div>
  )
}
