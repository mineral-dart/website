import { cn } from '@explainer/ui'
import { Icon } from '@iconify/react'
import type { ReactNode } from 'react'
import type { ProjectInfo } from '../lib/docs'

interface ProjectTabsProps {
  projects: ProjectInfo[]
  currentProject: string
  switchUrls: Record<string, string>
  /** Mobile menu trigger, shown at the start of the bar below md. */
  menu?: ReactNode
}

export function ProjectTabs({ projects, currentProject, switchUrls, menu }: ProjectTabsProps) {
  if (projects.length <= 1 && !menu) return null

  return (
    <div className="border-b border-border bg-background">
      <div className="mx-auto flex h-10 max-w-[1160px] items-end border-x border-border">
        {menu}
        <div className="flex h-full min-w-0 flex-1 items-end overflow-x-auto px-4">
          {projects.length > 1 &&
            projects.map((project) => {
              const isActive = project.name === currentProject
              return (
                <a
                  key={project.name}
                  href={switchUrls[project.name] ?? '#'}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    '-mb-px flex items-center gap-2 border-b-2 px-3 py-2.5 font-mono text-[11px] tracking-[.14em] whitespace-nowrap uppercase transition-colors',
                    'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary',
                    isActive
                      ? 'border-primary font-medium text-foreground'
                      : 'border-transparent text-muted-foreground hover:text-foreground',
                  )}
                >
                  {project.icon && <Icon icon={`lucide:${project.icon}`} className="size-3.5 shrink-0" />}
                  {project.title ?? project.name}
                </a>
              )
            })}
        </div>
      </div>
    </div>
  )
}
