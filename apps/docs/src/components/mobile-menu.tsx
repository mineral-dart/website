import { MobileMenu as MobileMenuShell } from '@explainer/ui'
import type { NavItem } from '../lib/docs'
import { docsStrings } from '../lib/ui-strings'
import { SearchCommand } from './search-command'
import { Sidebar } from './sidebar'

interface MobileMenuProps {
  locale: string
  items: NavItem[]
  currentPath: string
  authEnabled?: boolean
}

/** Below md the sidebar is hidden: this drawer, opened from the tab bar, holds search and navigation. */
export function MobileMenu({ locale, items, currentPath, authEnabled = false }: MobileMenuProps) {
  const t = docsStrings(locale)

  return (
    <MobileMenuShell
      title={t.menu}
      openLabel={t.openMenu}
      closeLabel={t.closeMenu}
      breakpoint="md"
      triggerClassName="flex items-center self-stretch border-r border-border px-3.5 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
    >
      <SearchCommand label={t.search} shortcut={false} />
      <div className="mt-4">
        <Sidebar items={items} currentPath={currentPath} authEnabled={authEnabled} />
      </div>
    </MobileMenuShell>
  )
}
