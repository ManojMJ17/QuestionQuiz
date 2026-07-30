import { Link } from 'react-router-dom'
import { BrainCircuit, ExternalLinkIcon } from 'lucide-react'

const PRODUCT_LINKS = [
  { to: '/categories', label: 'Categories' },
  { to: '/leaderboard', label: 'Leaderboard' },
]

const COMPANY_LINKS = [{ to: '/about', label: 'About' }]

export function Footer() {
  return (
    <footer className="border-t border-border/60">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 md:grid-cols-4">
        <div className="col-span-2 flex flex-col gap-2">
          <Link to="/" className="flex items-center gap-2 font-semibold">
            <BrainCircuit className="size-5 text-primary" />
            <span>QuizSphere</span>
          </Link>
          <p className="max-w-xs text-sm text-muted-foreground">
            Sharpen your skills with timed, category-based quizzes across programming and computer
            science topics.
          </p>
          <a
            href="https://github.com/ManojMJ17"
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-flex w-fit items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ExternalLinkIcon className="size-4" />
            GitHub
          </a>
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-sm font-semibold">Product</span>
          {PRODUCT_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-sm font-semibold">Company</span>
          {COMPANY_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>

      <div className="border-t border-border/60 py-6 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} QuizSphere. Built with Spring Boot &amp; React.
      </div>
    </footer>
  )
}
