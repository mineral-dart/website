import { LINKS, SiteFooter, siteFooterLabels } from '@explainer/ui'

export function Footer({ locale }: { locale: string }) {
  const { copyright, tagline } = siteFooterLabels(locale)

  return (
    <SiteFooter
      className="border-t"
      copyright={copyright}
      tagline={tagline}
      links={[
        { label: 'GitHub', href: LINKS.github },
        { label: 'Discord', href: LINKS.discord },
        { label: 'pub.dev', href: LINKS.pubdev },
        { label: 'Changelog', href: LINKS.changelog },
      ]}
    />
  )
}
