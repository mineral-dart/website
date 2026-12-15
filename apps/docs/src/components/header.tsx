import { SiteHeader, setCookie, siteHeaderLabels, siteHeaderLinks } from '@explainer/ui'
import type { NavItem, ProjectInfo } from '../lib/docs'
import { MobileMenu } from './mobile-menu'
import { ProjectTabs } from './project-tabs'

interface HeaderProps {
  projects: ProjectInfo[]
  currentProject: string
  currentLocale: string
  projectSwitchUrls: Record<string, string>
  localeSwitchUrls: Record<string, string>
  navItems: NavItem[]
  currentPath: string
  getStartedHref?: string | null
  appUrlOverrides?: Partial<Record<string, string>>
  authEnabled?: boolean
}

export function Header({
  projects,
  currentProject,
  currentLocale,
  projectSwitchUrls,
  localeSwitchUrls,
  navItems,
  currentPath,
  getStartedHref,
  appUrlOverrides,
  authEnabled = false,
}: HeaderProps) {
  const links = siteHeaderLinks(appUrlOverrides)

  // Docs pages exist per locale: switch to the same page in the other locale when it exists.
  const toggleLocale = (next: string) => {
    const target = localeSwitchUrls[next]
    if (!target) return
    setCookie('locale', next)
    window.location.href = target
  }

  return (
    <div className="sticky top-0 z-50 w-full bg-background">
      <SiteHeader
        links={links}
        labels={siteHeaderLabels(currentLocale)}
        getStartedHref={getStartedHref ?? links.quickstart}
        locale={currentLocale}
        onLocaleToggle={toggleLocale}
      />
      <ProjectTabs
        projects={projects}
        currentProject={currentProject}
        switchUrls={projectSwitchUrls}
        menu={<MobileMenu locale={currentLocale} items={navItems} currentPath={currentPath} authEnabled={authEnabled} />}
      />
    </div>
  )
}
