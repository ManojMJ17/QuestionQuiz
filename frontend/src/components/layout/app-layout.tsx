import { Outlet } from 'react-router-dom'
import { Toaster } from 'sonner'
import { Navbar } from '@/components/layout/navbar'
import { Footer } from '@/components/layout/footer'
import { useThemeStore } from '@/store/theme-store'

export function AppLayout() {
  const theme = useThemeStore((s) => s.theme)

  return (
    <div className="flex min-h-svh flex-col bg-background text-foreground">
      <Navbar />

      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />

      <Toaster theme={theme} position="top-right" richColors closeButton />
    </div>
  )
}
