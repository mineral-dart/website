import { AuthButton } from '@explainer/auth/react'
import { SearchCommand } from './search-command'
import { VersionSwitcher } from './version-switcher'

interface SidebarToolsProps {
  searchLabel: string
  versions: string[]
  currentVersion: string
  hasVersioning: boolean
  versionSwitchUrls: Record<string, string>
  authEnabled?: boolean
}

/** Top of the desktop sidebar: search (⌘K), version and account. */
export function SidebarTools({
  searchLabel,
  versions,
  currentVersion,
  hasVersioning,
  versionSwitchUrls,
  authEnabled = false,
}: SidebarToolsProps) {
  return (
    <div className="flex flex-col gap-2 px-4">
      <SearchCommand label={searchLabel} />
      {hasVersioning && (
        <VersionSwitcher
          versions={versions}
          currentVersion={currentVersion}
          hasVersioning={hasVersioning}
          switchUrls={versionSwitchUrls}
        />
      )}
      {authEnabled && <AuthButton />}
    </div>
  )
}
