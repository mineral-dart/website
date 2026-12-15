import type { NavItem, ProjectInfo } from '../lib/docs'
import { MobileMenu } from './mobile-menu'
import { ProjectTabs } from './project-tabs'
import { SiteBar } from './site-bar'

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
  return (
    <div className="sticky top-0 z-50 w-full bg-background">
      <SiteBar
        locale={currentLocale}
        localeSwitchUrls={localeSwitchUrls}
        getStartedHref={getStartedHref}
        appUrlOverrides={appUrlOverrides}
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
