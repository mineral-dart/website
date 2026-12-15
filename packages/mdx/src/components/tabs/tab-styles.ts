import { cn } from '@explainer/ui'

/** Shared by Tabs and CodeGroup: mono uppercase labels with a primary underline. */
export const tabBox = 'my-6 overflow-hidden rounded-[5px] border border-border'

export const tabList = 'flex overflow-x-auto border-b border-border bg-card px-1'

export const tabPanel =
  '[&_.code-block-header]:hidden [&_.code-block]:my-0 [&_.code-block]:rounded-none [&_.code-block]:border-0 [&_pre]:my-0 [&_pre]:rounded-none [&_pre]:border-0'

export function tabTrigger(active: boolean): string {
  return cn(
    '-mb-px inline-flex cursor-pointer items-center gap-1.5 border-b-2 px-3 py-2.5 font-mono text-[11px] tracking-[.14em] whitespace-nowrap uppercase transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary',
    active ? 'border-primary text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground',
  )
}
