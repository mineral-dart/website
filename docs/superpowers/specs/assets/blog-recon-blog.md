# apps/blog: how it works today

Repo root: `/Users/baptiste.parmantier/Development/mineral/website/apps/blog`. Package name is `@explainer/blog` (`package.json`). Scripts: `dev` runs `astro dev --port 4322`, `build` runs `astro build`.

## 0. Build result

`PUBLIC_BLOG_URL=http://localhost:4322 pnpm build` exits with code 0. The log contains no "warn" or "error" lines. Full log: `/private/tmp/claude-501/-Users-baptiste-parmantier-Development-mineral-website/fef4cfc8-a152-4cea-a834-344ec234698a/scratchpad/blogbuild.log`.

Tail of the log:
```
▶ src/pages/404.astro └─ /404.html
λ src/pages/[locale]/rss.xml.ts ├─ /en/rss.xml └─ /fr/rss.xml
▶ src/pages/index.astro └─ /index.html
▶ src/pages/[locale]/[slug].astro ├─ /en|fr/deploying-explainer-production/index.html, /en|fr/mdx-components-deep-dive/index.html, /en|fr/introducing-explainer-v2/index.html
[@explainer/thumbnail] Thumbnail generated for 404, fr/deploying-explainer-production, en/introducing-explainer-v2, ... (7 total)
[build] 8 page(s) built in 11.57s
[build] Complete!
```

- The build creates no thumbnail for `/`, because the integration skips an empty pathname.
- There is no `.env` file at the repo root. So `PUBLIC_DOCS_URL` is unset, and in the built output the docs links stay relative. Example from `dist/en/introducing-explainer-v2/index.html`: `href="/en/explainer/deployment/docker"`.
- Built titles: `Articles — Blog`, `Introducing Explainer v2 — Blog`, `404 — Page not found — Blog`.
- The built `dist/en/rss.xml` has `<title>Explainer Blog</title><description>Latest articles from the Explainer blog</description>`.

## 1. Config files

**`astro.config.ts`**
- `loadRootEnv()` (lines 14-26) reads `../../.env` by hand. Line 31 sets `site: process.env.PUBLIC_BLOG_URL || env.PUBLIC_BLOG_URL`.
- MDX remark plugins, in order (lines 35-41): `remarkAutoImport, remarkCodeBlocks, remarkDirective, [remarkDocsLinks, { docsUrl: process.env.PUBLIC_DOCS_URL || env.PUBLIC_DOCS_URL }], remarkDirectiveHandler`.
- `thumbnailIntegration({ appName: 'Blog', content: { type: 'collection', dir: './src/content/posts' } })` (lines 43-46).
- `vite.envDir: '../../'`, `markdown.shikiConfig` comes from `@explainer/mdx/shiki`.
- Compared with `apps/docs/astro.config.*`, the plugin chain is the same except for `remarkDocsLinks`. The blog has no `optimizeDeps`, no `devToolbar:false` and no `hmr.clientPort`.

**`src/config.ts`**
- `defineConfig({ titleTemplate: '%s — Blog', description: 'Explainer Blog' })`.
- It inherits from `packages/config` defaults: `name 'Mineral'`, `favicon '/favicon.svg'`, `sponsors: []`, `locales ['en','fr']`.

**`src/content.config.ts`** (lines 4-16)
- `posts` collection, `glob({ pattern: '**/*.mdx', base: './src/content/posts' })`.
- Schema: `title: string`, `description: string`, `short_description?: string`, `date: z.coerce.date()`, `tags: string[] default []`, `cover?: string`, `status: enum['draft','published'] default 'draft'`, `author?: string`.

**`vercel.json`**
- `buildCommand: "cd ../.. && pnpm --filter @explainer/blog build"`, `outputDirectory: "dist"`.

**`tsconfig.json`**
- Extends `astro/tsconfigs/strict`. Path aliases point `@explainer/ui` and `@explainer/mdx` at the package sources.

**`public/`**
- `favicon.svg` and `logo.svg`.

## 2. Library modules

**`src/lib/posts.ts`**
- `getPublishedPosts` (14-18): keeps posts with `status === 'published'` and sorts them by date, newest first. A draft gets no page, no RSS entry and no listing card. Because of the schema default, a post with no `status` is a draft.
- `getAllTags` (20-31): counts tags on published posts, sorted by count.
- `getPostLocale` (33-35): `post.id.split('/')[0]`. The locale is the first folder (`posts/en/…`, `posts/fr/…`).
- `getPostSlug` (37-41): `getPostHref` (43-45) returns `` `/${locale}/${slug}` ``, for example `/en/introducing-explainer-v2`.
- `getLocales` (51-57): the set of locale folders across all posts, drafts included.
- `buildLocaleSwitchUrls` (59-71): finds the post with the same slug in each other locale. If none exists, it falls back to `'/'`.
- `formatDate` (81-88): maps to BCP47 through `localeBcp47` (en/fr/de/es/pt/ja).
- `getReadingTime` (90-94): 200 words per minute, minimum 1.
- Unused exports: `buildListingSwitchUrls`, `getFeaturedPosts`, `getNonFeaturedPosts`, `POSTS_PER_PAGE=10`, `paginatePosts`. There is no pagination and no tag pages.

**`src/lib/authors.ts`** (8-15)
- One author: `leadcode_dev: { name: 'Baptiste Parmantier', title: 'Creator of Explainer', avatar: 'https://avatars.githubusercontent.com/u/8946317?v=4', href: 'https://github.com/LeadcodeDev' }`.
- `getAuthor(id)`.
- All six posts use `author: leadcode_dev`. "Creator of Explainer" appears 6 times in the built `index.html`, on the card hover.

**`src/i18n/ui.ts`**
- `defaultLang = 'en'`. The `en` and `fr` dictionaries have the same keys:
  - `index.title`
  - `index.heading.prefix` (Latest / Derniers)
  - `index.heading.highlight` (articles)
  - `index.empty`
  - `index.noResults`
  - `rss.title`
  - `rss.description`
  - `footer.text`
  - `post.back`
  - `post.published`
  - `hero.minRead`
  - `nav.rss`
  - `tagFilter.placeholder`
  - `toc.title`
  - `sponsors.title`
  - `author.label`
  - `share.linkedin|twitter|facebook|copyLink`
- `footer.text` is defined but never used. `hero.minRead` is only used in the unused `HeroSection`.

**`src/i18n/utils.ts`**
- `useTranslations(locale)` looks up `ui[locale][key]` and falls back to `ui.en[key]`.

**`src/plugins/remark-docs-links.ts`**
- Pattern (line 3): `/^\/(en|fr)\/explainer\//`.
- It rewrites markdown `link` nodes whose `url` matches (lines 26-28).
- It also rewrites `containerDirective` and `leafDirective` nodes whose `attributes.href` matches (31-37), for example `:::card{href="/en/explainer/..."}`. It runs before `remarkDirectiveHandler`.
- The rewrite is `docsUrl + node.url`, with the trailing `/` of `docsUrl` stripped. Example: `https://docs.x` + `/en/explainer/getting-started`.
- If `docsUrl` is empty, it does nothing (line 22).
- It does not touch text directives or JSX `<Card href>`.
- The real docs app builds URLs as `` `/${locale}/${project}${version}/${segments}` `` (`apps/docs/src/lib/docs.ts:73-81`). Its projects are `decouvrir`, `deploiement`, `discord`, `guides` and `outillage`. There is no `explainer` project, so every rewritten link would point to a docs page that does not exist.

## 3. Layouts

**`src/layouts/base.astro`**
- Imports `globals.css` and `ClientRouter` (view transitions).
- Props: `title`, `description` (default `siteConfig.description` = "Explainer Blog"), `thumbnail`, `locale='en'`, `localeSwitchUrls`.
- `thumbnailUrl` (line 21) defaults to `${pathname}/thumbnail.png`. The OG and Twitter meta tags use it as a relative URL.
- Lines 47-64: an inline theme script reads the `theme` cookie and toggles `.dark` and `data-theme`. It runs again on `astro:after-swap`.
- Body: `class="flex min-h-screen flex-col bg-background font-sans text-foreground antialiased"`.
- `<BlogNavbar ... client:load transition:persist />`.
- Main: `class="flex-1 flex flex-col mx-auto max-w-6xl px-6 py-10 w-full"`.
- `<SiteFooter className="border-t" copyright tagline links=[GitHub LINKS.github, Discord LINKS.discord, t('nav.rss') → /${locale}/rss.xml]>`. The labels come from `siteFooterLabels`: "© 2026 Mineral · MIT" and "Cut in Dart" / "Taillé en Dart".
- `appUrlOverrides` come from `import.meta.env.PUBLIC_WEBSITE_URL/DOCS_URL/BLOG_URL`.

**`src/layouts/post.astro`**
- Back link (35-37): `href="/"`, `class="text-sm font-medium text-primary hover:underline transition-colors"`, text `← {t('post.back')}`.
- Three-column flex: `class="flex gap-8 relative"`.
  - Left: `aside.hidden lg:block w-12 shrink-0` holds the vertical `ShareButtons`.
  - Center: `article.min-w-0 flex-1 max-w-3xl`.
  - Right: `aside.hidden xl:block w-56 shrink-0` holds `TableOfContents`, which also receives the author.
- Header:
  - h1 `text-4xl md:text-5xl font-bold tracking-tight leading-tight mb-4`
  - description `text-lg text-muted-foreground mb-4`
  - `{t('post.published')} {formatDate}` with `text-sm text-muted-foreground`
- Tags (55-66): links to `/?tags=<tag>`, `class="rounded-full border px-3 py-1 text-xs font-medium text-muted-foreground hover:text-primary hover:border-primary transition-colors"`.
- Cover (67-73): shown only if frontmatter `cover` is set, `class="w-full aspect-2/1 object-cover rounded-xl mb-10"`. The generated thumbnail is not shown as a cover. It is only used for OG.
- Body: `div.prose prose-neutral dark:prose-invert max-w-none`.
- On mobile, share buttons appear at the bottom: `div.lg:hidden mt-10` with `<ShareButtons horizontal>`.
- No reading time is shown in the post layout, even though it is passed as a prop.
- There is no previous/next navigation and no related posts.
- The author card is only visible at `xl` widths and up, inside the TOC column.

## 4. Pages

**`src/pages/index.astro`**: the listing
- It is server-rendered once with `locale = defaultLang` ('en'). Every published post from every locale goes into one grid.
- Heading (22-25): `h1.text-4xl md:text-5xl font-bold tracking-tight` contains `<span data-i18n="index.heading.prefix">` and `<span class="text-primary" data-i18n="index.heading.highlight">`.
- `<TagFilter tags locale client:load />`.
- Grid (33): `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8`. Each card wrapper carries `data-tags`, `data-title`, `data-description` and `data-locale`.
- Each card gets a `PostCard` with:
  - `description = short_description ?? description`
  - `cover = data.cover ?? ${href}/thumbnail.png`
  - `locale='en'`: dates are always formatted in English, even on FR cards.
  - `author = getAuthor(...)`
- Empty state (53-57) appears only when there are zero published posts in total: `text-muted-foreground text-lg` with `t('index.empty')`.
- Client script (61-89, `define:vars` supportedLocales/fallbackLocale/translations):
  - `detectLocale()` picks the `locale` cookie if it is supported, otherwise the browser language if supported, otherwise 'en'.
  - `applyLocale` sets `window.__detectedLocale`, hides every `[data-locale]` element whose locale does not match (`style.display='none'`), and dispatches `locale:change`.
  - A `locale:change` listener rewrites the `textContent` of `[data-i18n]` elements.
  - It runs again on `astro:after-swap`.
- A locale with zero posts behaves as follows:
  - `supportedLocales` comes from `getLocales(allPosts)`, so a locale is only listed if its folder contains at least one post, drafts included.
  - If a locale has only drafts, it is still "supported". All cards get hidden and the page shows a blank grid. The `index.empty` block does not show, because it is server-side and counts all posts.
  - `TagFilter`'s "no results" box only shows when a filter is active.
  - A locale with no folder at all is not detected and falls back to 'en'.
  - The tag list is global, built from all locales, and is not filtered by locale.
- The `<html lang>`, `<title>`, TagFilter placeholder, footer and post-card dates stay in English. Only the elements marked `data-i18n` change, plus the navbar labels.

**`src/pages/[locale]/[slug].astro`**
- `getStaticPaths` creates one path per published post: `{ locale, slug }`, with props `post` and `locales`.
- It renders through `PostLayout` with:
  - `thumbnail = ${href}/thumbnail.png`
  - `url = new URL(href, Astro.site ?? origin)`, used by the share buttons
  - `localeSwitchUrls` built from all posts, drafts included. That means a draft translation's URL can be the switch target and lead to a 404.
- `Content components` (47-52): `h1-h6: H1..H6, a: Link, p: Paragraph, ul/ol, pre: Pre, code: Code, blockquote: Blockquote, MathBlock, MermaidBlock`, all from `@explainer/mdx`.

**`src/pages/[locale]/rss.xml.ts`**
- One feed per locale from `getLocales`: `/en/rss.xml` and `/fr/rss.xml`.
- It contains the published posts of that locale.
- `title`/`description` come from `t('rss.title')` and `t('rss.description')`. `site: context.site!`. Item link: `/${locale}/${slug}`.
- Items have no `content`, no `categories` and no author.

**`src/pages/404.astro`**
- English text is hard-coded:
  - label `p.text-primary text-sm font-semibold tracking-widest uppercase mb-4` with "404"
  - h1 "Page not found"
  - "Sorry, we couldn't find the page you're looking for."
  - button `href="/"` "Back to blog" with `class="inline-flex items-center justify-center rounded-md bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"`
- Section: `flex-1 flex flex-col items-center justify-center text-center`.

## 5. Components

**`PostCard.astro`**
- Card markup:
  - Root: `article.post-card group`.
  - Link: `post-card-link block rounded-xl overflow-hidden relative border border-transparent hover:border-primary/20 transition-colors duration-400`.
  - Hover gradient overlay: `pointer-events-none absolute inset-0 z-20 opacity-0 group-hover:opacity-100 ... bg-linear-to-b from-primary/20 via-primary/10 to-transparent`.
  - Image: `post-card-img rounded-t-xl bg-muted aspect-16/10 shrink-0 rounded-xl`. Without a cover, it falls back to `bg-linear-to-br from-primary/20 to-primary/5`.
  - Body: `post-card-body relative z-30 p-3 flex flex-col`.
- Card content:
  - Up to 3 tags, each `rounded border border-primary/30 bg-primary/10 text-primary ... px-2 py-px text-[9px] font-semibold uppercase tracking-wider`.
  - Date `text-xs font-semibold uppercase tracking-wider text-muted-foreground`.
  - h2 `font-bold text-lg leading-snug mt-1.5 line-clamp-2`.
  - Description `post-card-desc ... line-clamp-4 opacity-0 group-hover:opacity-100 ... delay-100`.
  - Author row (`size-9 rounded-full` avatar, name, `author.title`), revealed on hover.
- The `readingTime` prop is received but not rendered.
- Script (70-113):
  - It measures every card and forces the same height on all of them.
  - It sets `--slide: -imgHeight px`. On hover, the CSS `.post-card:hover .post-card-inner { transform: translateY(var(--slide)) }` slides the image out and reveals the description and author.
  - It runs again on `resize`, `astro:after-swap` and `tags:filter`.

**`HeroSection.astro`**
- Featured layout for 1, 2 or 3+ posts (`rounded-xl border bg-card`, `aspect-[16/10]`, `lg:row-span-2`).
- It is not imported anywhere.
- It has a bug: `href={{getPostHref(first)}}` uses double braces, which creates an object.

**`TagFilter.tsx`** (React)
- Search input: `w-full rounded-md border border-border bg-transparent pl-10 pr-4 py-2 max-w-sm text-sm ... focus:border-primary/50`.
- Tag buttons:
  - Base: `flex items-center gap-1.5 rounded-md border px-4 py-1.5 text-sm ... border-dashed`.
  - Active: `border-primary/50 bg-primary/5 text-primary font-medium`.
  - Inactive: `border-border text-muted-foreground hover:border-foreground/30 hover:text-foreground`.
- Filtering is done in the DOM: it sets `card.hidden` on `[data-tags]`. Tags use OR logic. The query matches title and description.
- It syncs `?tags=a,b&q=` through `history.replaceState` and dispatches `tags:filter`.
- No-results box: `rounded-xl border-2 border-dashed border-border py-20` with `t('index.noResults')`.
- `visibleCount` skips cards whose locale is hidden, but `useEffect` only runs again when tags or query change, not on `locale:change`.

**`ShareButtons.tsx`**
- Share URLs:
  - LinkedIn `share-offsite?url=`
  - Twitter `twitter.com/intent/tweet?url&text`
  - Facebook `sharer.php?u=`
  - Copy uses `navigator.clipboard`; the button shows a check icon for 2 s.
- Button class: `flex items-center justify-center rounded-full size-10 border text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary hover:border-primary/30`.
- Vertical wrapper: `sticky top-24 flex flex-col gap-3`. Horizontal: `flex gap-3 justify-center`.
- `aria-label` values come from the `share.*` keys.

**`TableOfContents.tsx`**
- Shows h2 and h3 headings. An IntersectionObserver uses `rootMargin '-80px 0px -75% 0px'`.
- Nav: `sticky top-24 h-fit`. Title: `text-sm font-medium mb-3` with `t('toc.title')`.
- List: `ul.border-l border-border space-y-0.5`.
  - Items: `block -ml-px border-l-2 py-1 text-sm ...`, with `pl-6` for h3 and `pl-3` for h2.
  - Active: `border-primary text-primary font-medium`. Inactive: `border-transparent text-muted-foreground hover:text-foreground`.
- Then `<AuthorCard label={t('author.label')}>` and `<SponsorCards sponsors={defaultSponsors} title={t('sponsors.title')}>`. Sponsors is an empty array, so it renders nothing.
- It returns `null` when there are no h2/h3 headings, which also hides the author card.

**`AuthorCard.tsx`**
- Wrapper: `cn('border-t border-dashed border-border pt-4 mt-4', className)`.
- Label: `text-sm font-medium mb-3`.
- Avatar: `h-10 w-10 rounded-full ring-1 ring-border shrink-0`. Name: `text-sm font-medium truncate`. Title: `text-xs text-muted-foreground truncate`.
- When `href` is set, the card is a link: `block rounded-md p-2 -mx-2 transition-colors hover:bg-accent/50` with `target=_blank`.

**`blog-navbar.tsx`**
- Wraps `SiteHeader` from `@explainer/ui` with `siteHeaderLinks(appUrlOverrides)` and `siteHeaderLabels(locale)`.
- `getStartedHref = links.quickstart`, which is `${docsBase}/fr/decouvrir/demarrage-rapide`. It is always the FR URL.
- `isListing` is true when `activePath === '/'`.
- On the listing:
  - On mount it reads `window.__detectedLocale` and listens for `locale:change`.
  - `toggleLocale` sets the `locale` cookie, shows or hides `[data-locale]`, dispatches `locale:change`, and dispatches `tags:filter` on `document`. PostCard listens on `document`, so this works.
- On a post page, `toggleLocale` sets the cookie and navigates to `localeSwitchUrls[next]`.
- The navbar has no blog-specific links: no RSS link and no tag link.

**`src/styles/globals.css`**
- Imports `@explainer/ui/styles/globals.css`.
- `@source` for `packages/ui/src` and `packages/mdx/src`.
- Custom `.prose table` styles: border, `var(--radius-lg)`, muted thead, hover rows.
- `.scrollbar-hide`.
- No blog-specific fonts or tokens.

## 6. MDX: components and callout syntax

The blog uses the same pipeline as docs. `remark-directive`, `@explainer/mdx` `remarkAutoImport`, `remarkCodeBlocks` and `remarkDirectiveHandler` are all wired (`astro.config.ts:35-41`).

- **Auto-imported components** (`packages/mdx/src/remark-auto-import.ts:3-17`): Callout, CardGroup, Card, Steps, Step, Tabs, Tab, CodeGroup, Preview, PreviewDemo, PreviewCode, MathBlock, MermaidBlock. They can be used as JSX without an import.
- **Directive mapping** (`remark-directive-handler.ts:15-26`), for container and leaf directives only:
  - `callout` → Callout
  - `card-group` → CardGroup (`cols` is parsed as a number)
  - `card` → Card
  - `step-group` → Steps
  - `step` → Step
  - `preview` → Preview
  - `code-preview` → PreviewDemo
  - `content-preview` → PreviewCode
  - `codegroup` and `code-group` → CodeGroup (titles come from the code meta `[label]`)
- **No `:::tabs` directive.** Tabs and Tab only work as JSX.
- **Syntax used in the posts** (`en/mdx-components-deep-dive.mdx`):
  - `:::callout{variant="info" title="When to use callouts"} … :::` (also `variant="warning"` and `"success"`)
  - `::::card-group{cols=3}` / `:::card{label="…" icon="lucide:feather" href="…"}`
  - `::::step-group` / `:::step{title="…"}`

## 7. Every user-visible "Explainer" (`grep -ri explainer`, excluding `@explainer/` imports)

**Chrome and metadata**
- `src/config.ts:5` `description: 'Explainer Blog'`: the default meta and OG description for the listing and 404.
- `src/i18n/ui.ts:13-14` `'Explainer Blog'`, `'Latest articles from the Explainer blog'`; FR at `:56-57` `'Blog Explainer'`, `'Les derniers articles du blog Explainer'`: the RSS channel title and description.
- `src/i18n/ui.ts:17` `'Built with Explainer v2'` / `:60` `'Construit avec Explainer v2'`: defined but not rendered.
- `src/lib/authors.ts:11` `title: 'Creator of Explainer'`: shown on post-card hover and in the post AuthorCard.

**Not visible**
- `src/plugins/remark-docs-links.ts:3,16,25,30`: the pattern `/(en|fr)/explainer/` and comments.
- `package.json` name `@explainer/blog` and the `@explainer/*` dependencies.

**Content: all six posts are Explainer demo content**
- Slugs and titles:
  - `introducing-explainer-v2`: "Introducing Explainer v2" / "Présentation d'Explainer v2"
  - `mdx-components-deep-dive`: "A deep dive into Explainer's MDX components" / "Plongée dans les composants MDX d'Explainer"
  - `deploying-explainer-production`: "Deploying Explainer to production: a complete guide" / "Déployer Explainer en production : le guide complet"
- Body hits in each EN file, with matching FR lines:
  - `introducing-explainer-v2.mdx`: lines 2, 3, 11, 13, 15, 21, 25, 51, 54, 88-89 (`git clone https://github.com/explainer/explainer-v2`), 94, 120, 142, 148. Docs links at 28-44, 58-66, 71, 81, 116, 123-135 and 145.
  - `mdx-components-deep-dive.mdx`: lines 2, 3, 11, 17, 60, 75, 119, 130 (`'explainer_v2'`), 143, 152-153 (`github.com/LeadcodeDev/explainer_v2`) and 170. Docs links at 59, 63 and 173.
  - `deploying-explainer-production.mdx`: lines 2, 3, 15, 36-38 (`explainer.dev` URLs), 58-60 (`explainer-docs/blog/website`), 94, 110, 142-144 and 150. Docs link at 193.
- Thumbnails (headline "Blog", plus the post title and short description) are generated for these Explainer-titled posts.
- The build output contains "Explainer" text in share URLs, `<title>` tags and RSS items.

## 8. Thumbnail generation (`packages/thumbnail/src/integration.ts`)

- **Dev:** middleware answers any `*/thumbnail.png` request with a PNG generated by satori and resvg. Responses are cached in memory.
- **Build:** the `astro:build:done` hook runs for every built page. It looks up the page in an index built from the content directory with gray-matter, keyed by the file path without extension (for example `en/introducing-explainer-v2`). It renders with `headline: appName ('Blog')`, `title`, and `description: short_description ?? description`, then writes `dist/<pathname>/thumbnail.png`.
- If a page is not in the index, a fuzzy or fallback match is used. The 404 page got `dist/404/thumbnail.png` this way.
- The index includes draft files, but only built pages get images.
- The listing card uses `${href}/thumbnail.png` as its image when there is no `cover`. All six current posts have no `cover`, so every card shows a generated thumbnail.

## 9. Gaps

- No previous/next links and no related posts.
- No reading time is rendered anywhere in use.
- No pagination and no tag pages.
- No per-locale listing route (`/en`, `/fr`). `buildListingSwitchUrls` exists but is unused.
- Locale switching on the listing happens only on the client: SSR always renders EN with every locale's cards.
- RSS is only linked from the footer.
- The 404 page is not localized.
- The docs-link rewrite targets a docs path (`/explainer/`) that the docs app does not have.