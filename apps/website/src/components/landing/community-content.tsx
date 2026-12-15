import { useLocale } from '../../lib/landing/use-locale'
import { useTranslations } from '../../i18n/utils'

export interface CommunityContentProps {
  githubUrl: string
  discordUrl: string
  pubUrl: string
}

const label = 'mt-auto pt-3.5 font-mono text-[11px] font-medium tracking-[.14em] text-muted-foreground uppercase'
const cell =
  'flex min-w-0 flex-col gap-2.5 border-b border-border px-[26px] py-7 transition-colors last:border-b-0 hover:bg-soft focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary min-[901px]:border-r min-[901px]:border-b-0 min-[901px]:last:border-r-0'

export function CommunityContent({ githubUrl, discordUrl, pubUrl }: CommunityContentProps) {
  const t = useTranslations(useLocale())
  const cells = [
    { name: 'GitHub', body: t('community.github'), href: githubUrl, label: 'mineral-dart/mineral →' },
    { name: 'Discord', body: t('community.discord'), href: discordUrl, label: 'discord.gg/fH9UQDMZSn →' },
    { name: 'pub.dev', body: t('community.pub'), href: pubUrl, label: 'mineral 5.1.0 →' },
  ]

  return (
    <>
      <div className="border-b border-border px-5 pt-16 pb-9 min-[901px]:px-12 min-[901px]:pt-[88px] min-[901px]:pb-12">
        <span className="font-mono text-[11px] tracking-[.14em] text-accent-text uppercase">
          {t('community.eyebrow')}
        </span>
        <h2 className="mt-4 max-w-[15em] text-[clamp(32px,4.4vw,52px)] leading-[1.04] font-medium tracking-[-.035em]">
          {t('community.heading')}
        </h2>
      </div>
      <div className="grid border-b border-border grid-cols-1 min-[901px]:grid-cols-3">
        {cells.map((item) => (
          <a key={item.name} href={item.href} className={cell}>
            <h3 className="text-xl font-medium tracking-[-.01em]">{item.name}</h3>
            <p className="text-[14.5px] text-muted-foreground">{item.body}</p>
            <span className={label}>{item.label}</span>
          </a>
        ))}
      </div>
    </>
  )
}
