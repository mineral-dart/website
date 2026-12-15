import { useLocale } from '../../lib/landing/use-locale'
import { useTranslations } from '../../i18n/utils'
import { LocaleToggle } from './locale-toggle'
import { ThemeMenu } from './theme-menu'

export interface NavCellsProps {
  docsUrl: string
  blogUrl: string
  githubUrl: string
  changelogUrl: string
}

const cell =
  'hidden items-center border-l border-border px-4 text-[13.5px] whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary md:flex'

export function NavCells({ docsUrl, blogUrl, githubUrl, changelogUrl }: NavCellsProps) {
  const t = useTranslations(useLocale())

  return (
    <>
      <a href={docsUrl} className={cell}>{t('nav.docs')}</a>
      <a href={docsUrl} className={cell}>{t('nav.guide')}</a>
      <a href={blogUrl} className={cell}>{t('nav.blog')}</a>
      <a href={changelogUrl} className={cell}>{t('nav.changelog')}</a>
      <div className="flex-1" />
      <a href={githubUrl} className={cell}>{t('nav.github')}</a>
      <LocaleToggle />
      <ThemeMenu />
      <a
        href="#build"
        className="flex items-center bg-primary px-5 text-[13px] font-semibold whitespace-nowrap text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-foreground"
      >
        {t('nav.cta')}
      </a>
    </>
  )
}
