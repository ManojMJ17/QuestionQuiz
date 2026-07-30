import { BrainCircuit, Layers, ServerCog, Sparkles } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useDocumentTitle } from '@/hooks/use-document-title'

const FRONTEND_STACK = ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'TanStack Query', 'Zustand']
const BACKEND_STACK = ['Spring Boot', 'Java 21', 'PostgreSQL', 'Eureka', 'API Gateway', 'OpenFeign', 'Docker']

const HIGHLIGHTS = [
  {
    icon: Layers,
    title: 'Microservices architecture',
    description:
      'The backend is split into independently deployable services — Question, Quiz, and an API Gateway — registered with a Eureka discovery server.',
  },
  {
    icon: ServerCog,
    title: 'Gateway-only frontend',
    description:
      'This UI never talks to a backend service directly. Every request is routed through the API Gateway, which is the single entry point into the system.',
  },
  {
    icon: Sparkles,
    title: 'Modern frontend tooling',
    description:
      'Built with React 19 and TypeScript on Vite, using TanStack Query for server state and Zustand for lightweight client state.',
  },
]

export function AboutPage() {
  useDocumentTitle('About')

  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <div className="mb-12 flex flex-col items-center gap-3 text-center">
        <BrainCircuit className="size-10 text-primary" />
        <h1 className="text-3xl font-bold">About QuizSphere</h1>
        <p className="max-w-xl text-muted-foreground">
          QuizSphere is a full-stack quiz platform built as a demonstration of a Spring Boot
          microservices backend paired with a modern React frontend.
        </p>
      </div>

      <div className="mb-12 flex flex-col gap-4">
        {HIGHLIGHTS.map((item) => (
          <Card key={item.title}>
            <CardContent className="flex items-start gap-4 p-5">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <item.icon className="size-5" />
              </div>
              <div>
                <h2 className="font-semibold">{item.title}</h2>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <h3 className="mb-3 text-sm font-semibold text-muted-foreground">Frontend</h3>
          <div className="flex flex-wrap gap-2">
            {FRONTEND_STACK.map((tech) => (
              <Badge key={tech} variant="secondary">
                {tech}
              </Badge>
            ))}
          </div>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-semibold text-muted-foreground">Backend</h3>
          <div className="flex flex-wrap gap-2">
            {BACKEND_STACK.map((tech) => (
              <Badge key={tech} variant="secondary">
                {tech}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
