import { cn } from '@explainer/ui'
import { Icon } from '@iconify/react'
import * as React from 'react'
import { useAuth } from '@explainer/auth/react'
import { hasRequiredRole } from '@explainer/auth'
import { filterNavByAccess, type NavItem } from '../lib/docs'

interface SidebarProps {
  items: NavItem[]
  currentPath: string
  authEnabled?: boolean
}

const normalize = (p: string) => p.replace(/\/$/, '') || '/'

export function Sidebar({ items: initialItems, currentPath: initialPath, authEnabled = false }: SidebarProps) {
  const [items, setItems] = React.useState(initialItems)
  const [currentPath, setCurrentPath] = React.useState(() => normalize(initialPath))

  const { status, user } = useAuth()
  const visibleItems = React.useMemo(() => {
    if (!authEnabled) return items
    return filterNavByAccess(items, (item) => {
      if (!item.requiresAuth) return true
      if (status !== 'authenticated') return false
      return hasRequiredRole(user?.roles ?? [], item.requiredRoles ?? [])
    })
  }, [items, authEnabled, status, user])

  React.useEffect(() => {
    const handleBeforeSwap = (e: Event) => {
      const newDoc = (e as CustomEvent & { newDocument: Document }).newDocument
      const dataEl = newDoc?.getElementById('docs-nav-data')
      if (dataEl) {
        try {
          setItems(JSON.parse(dataEl.getAttribute('data-items') || '[]'))
        } catch {}
      }
    }
    const handleAfterSwap = () => setCurrentPath(normalize(window.location.pathname))

    document.addEventListener('astro:before-swap', handleBeforeSwap)
    document.addEventListener('astro:after-swap', handleAfterSwap)
    return () => {
      document.removeEventListener('astro:before-swap', handleBeforeSwap)
      document.removeEventListener('astro:after-swap', handleAfterSwap)
    }
  }, [])

  return (
    <nav className="flex-1 overflow-y-auto">
      <ul>
        {visibleItems.map((item) => (
          <SidebarItem key={item.slug} item={item} currentPath={currentPath} />
        ))}
      </ul>
    </nav>
  )
}

function SidebarItem({ item, currentPath, depth = 0 }: { item: NavItem; currentPath: string; depth?: number }) {
  const [open, setOpen] = React.useState(() => {
    if (item.type === 'category') {
      return isActiveCategory(item, currentPath)
    }
    return false
  })

  React.useEffect(() => {
    if (item.type === 'category') {
      setOpen(isActiveCategory(item, currentPath))
    }
  }, [currentPath, item])

  // Group: bold label, no collapse, children always visible, depth resets
  if (item.type === 'group') {
    return (
      <li className="mt-7 first:mt-0">
        <div className="px-4 pb-2 font-mono text-[11px] tracking-[.14em] text-muted-foreground uppercase">
          {item.title}
        </div>
        <ul>
          {item.children?.map((child) => (
            <SidebarItem key={child.slug} item={child} currentPath={currentPath} depth={0} />
          ))}
        </ul>
      </li>
    )
  }

  if (item.type === 'page') {
    const isActive = currentPath === normalize(item.href)
    return (
      <li>
        <a
          href={item.href}
          // Sidebar pages are fetched as soon as they are visible, so a click
          // swaps the page without waiting for the network.
          data-astro-prefetch="viewport"
          className={cn(
            'flex items-center gap-2.5 px-4 py-[7px] text-sm transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary',
            isActive
              ? 'bg-soft font-medium text-foreground shadow-[inset_2px_0_0_var(--color-primary)]'
              : 'text-muted-foreground hover:text-foreground',
          )}
          aria-current={isActive ? 'page' : undefined}
          style={depth > 0 ? { paddingLeft: `${1 + depth}rem` } : undefined}
        >
          {item.icon && <Icon icon={`lucide:${item.icon}`} className="size-4 shrink-0" />}
          {item.title}
        </a>
      </li>
    )
  }

  // Category: collapsible
  return (
    <li>
      <button
        onClick={() => setOpen(!open)}
        className={cn(
          'flex w-full items-center gap-2.5 px-4 py-[7px] text-sm transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary',
          'text-muted-foreground hover:text-foreground',
        )}
        style={depth > 0 ? { paddingLeft: `${1 + depth * 0.75}rem` } : undefined}
      >
        {item.icon && <Icon icon={`lucide:${item.icon}`} className="size-4 shrink-0" />}
        {item.title}
        <Icon
          icon="lucide:chevron-down"
          className={cn('size-3.5 shrink-0 text-muted-foreground transition-transform ml-auto', !open && '-rotate-90')}
        />
      </button>
      {open && item.children && (
        <ul>
          {item.children.map((child) => (
            <SidebarItem key={child.slug} item={child} currentPath={currentPath} depth={depth + 1} />
          ))}
        </ul>
      )}
    </li>
  )
}

function isActiveCategory(item: NavItem, currentPath: string): boolean {
  if (item.type === 'page') return currentPath === normalize(item.href)
  return item.children?.some((child) => isActiveCategory(child, currentPath)) ?? false
}
