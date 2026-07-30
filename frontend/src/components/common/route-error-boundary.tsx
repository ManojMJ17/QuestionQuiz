import { isRouteErrorResponse, useRouteError } from 'react-router-dom'
import { ErrorState } from '@/components/common/error-state'

export function RouteErrorBoundary() {
  const error = useRouteError()

  const description = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : error instanceof Error
      ? error.message
      : 'An unexpected error occurred.'

  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <ErrorState
        title="This page ran into a problem"
        description={description}
        onRetry={() => window.location.assign('/')}
      />
    </div>
  )
}
