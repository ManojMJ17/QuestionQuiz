import {
  BinaryIcon,
  BookOpenIcon,
  CoffeeIcon,
  CpuIcon,
  DatabaseIcon,
  FileJsonIcon,
  NetworkIcon,
  TerminalIcon,
  type LucideIcon,
} from 'lucide-react'

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  Java: CoffeeIcon,
  Python: TerminalIcon,
  JavaScript: FileJsonIcon,
  C: BinaryIcon,
  'C++': CpuIcon,
  SQL: DatabaseIcon,
  'Data Structures & Algorithms': NetworkIcon,
}

export function getCategoryIcon(category: string): LucideIcon {
  return CATEGORY_ICONS[category] ?? BookOpenIcon
}
