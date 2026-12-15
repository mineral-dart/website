# Mineral visual vocabulary: reference for restyling `apps/blog`

Repo root: `/Users/baptiste.parmantier/Development/mineral/website`. All paths below are relative to it.

## 1. Page frame (the `max-w-[1160px] border-x` column)

Every occurrence:

| File:line | Element | Exact classes |
|---|---|---|
| `packages/ui/src/components/site-header.tsx:23` | `<header>` (full width) | `sticky top-[env(safe-area-inset-top,0px)] z-10 border-b border-border bg-background` |
| `packages/ui/src/components/site-header.tsx:24` | inner column | `mx-auto flex h-12 max-w-[1160px] items-stretch border-x border-border` |
| `packages/ui/src/components/site-footer.tsx:20` | `<footer>` (the footer is the column itself) | `mx-auto flex w-full max-w-[1160px] flex-wrap border-x border-border justify-between gap-4 px-6 pt-6 pb-10 font-mono text-xs leading-normal text-muted-foreground` (+ `className` through `cn`) |
| `apps/docs/src/components/project-tabs.tsx:18-19` | outer / column | outer `border-b border-border bg-background`; column `mx-auto flex h-10 max-w-[1160px] items-end border-x border-border` |
| `apps/docs/src/layouts/docs.astro:146` | body row | `mx-auto flex w-full max-w-[1160px] flex-1 border-x border-border` |
| `apps/website/src/pages/index.astro:27` | `<main>` | `mx-auto w-full max-w-[1160px] flex-1 border-x border-border` |
| `apps/website/src/pages/404.astro:16` | `<main>` | `mx-auto flex w-full max-w-[1160px] flex-1 flex-col items-center justify-center border-x border-border px-6 text-center` |
| `apps/docs/src/pages/404.astro:17` | `<main>` | same as above, plus `py-24` |

The `body` is the same in all three apps (website `layouts/base.astro:56`, docs `layouts/base.astro:53` and `layouts/docs.astro:129`, blog `layouts/base.astro:66`):

```
flex min-h-screen flex-col bg-background font-sans text-foreground antialiased
```

`<main>` takes `flex-1`, so the side rules run from the header to the footer.

### Docs layout (`apps/docs/src/layouts/docs.astro`)

The body row (146) holds three columns:

- **Left sidebar (147):** `sticky top-(--header-height) hidden h-[calc(100vh-var(--header-height))] w-60 shrink-0 overflow-y-auto border-r border-border py-8 md:block`, with `transition:persist transition:animate="none"`.
- **Main (161):** `<main class="min-w-0 flex-1 px-5 pt-10 pb-16 sm:px-10" transition:animate="none">`.
- **Right TOC (198-207):** a `<div transition:animate="none">` that wraps `TableOfContents`. The TOC's own `<nav>` draws `border-l`.

`--header-height` is set to `90px` (123-127): SiteHeader h-12 (48px) + 1px border-b, plus ProjectTabs h-10 (40px) + 1px border-b.

Footer: `<Footer locale>` (209). It renders `SiteFooter` with `className="border-t"` (`apps/docs/src/components/footer.tsx:8`).

### Landing (`apps/website`)

The sections inside `<main>` have no frame of their own. They split the column with `border-b` / `border-y` / `border-r` rules:

- `pillars-list.tsx:10`: `grid grid-cols-4 border-y border-border`
- Features intro (`feature-card.tsx:20`) ends in `border-b`.
- `final-cta.astro:6` ends in `border-b`.

The landing footer (`footer-content.tsx:8`) is `SiteFooter` without `border-t`. The line above it is the final section's `border-b`.

Section padding pattern:

- Intro block: `border-b border-border px-12 pt-[88px] pb-12`, with `max-[900px]:px-5 max-[900px]:pt-16 max-[900px]:pb-8` (`feature-card.tsx:20`) or `px-5 pt-16 pb-9 min-[901px]:px-12 min-[901px]:pt-[88px] min-[901px]:pb-12` (`community-content.tsx:24`).
- Hero: `px-12 pt-24 pb-10 max-[900px]:px-5` (`hero-content.tsx:36`).
- The website `<html>` has `class="scroll-pt-12"` (`apps/website/src/layouts/base.astro:19`).

### Blog today (for contrast)

`apps/blog/src/layouts/base.astro:68`:

```
<main class="flex-1 flex flex-col mx-auto max-w-6xl px-6 py-10 w-full">
```

This is 1152px wide, with no `border-x`, so it does not line up with the header and footer columns. The footer uses `className="border-t"` (line 72).

## 2. Typography

### Fonts

Defined at `packages/ui/src/styles/globals.css:1`, `:58-59`:

- `--font-sans: 'Space Grotesk', ui-sans-serif, system-ui, sans-serif`
- `--font-mono: 'JetBrains Mono', ui-monospace, Menlo, monospace`

Both come from Google Fonts. `body` uses `font-family: var(--font-sans)` (137).

### Display headings (sans, `font-medium`, negative tracking)

| Use | File:line | Classes |
|---|---|---|
| Hero h1 | `hero-content.tsx:51` | `text-[clamp(44px,7.6vw,96px)] leading-[.98] font-medium tracking-[-.045em]` |
| Section h2 (standard) | `feature-card.tsx:25`, `community-content.tsx:28`, `style-toggle.tsx:22`, `tooling.tsx:354` | `mt-4 max-w-[15em] text-[clamp(32px,4.4vw,52px)] leading-[1.04] font-medium tracking-[-.035em]` |
| Final CTA h2 | `final-cta-content.tsx:12` | `text-[clamp(36px,5.4vw,68px)] leading-none font-medium tracking-[-.045em]` |
| Accent second line | `hero-content.tsx:54`, `final-cta-content.tsx:15` | `<em className="text-accent-text not-italic">` |
| Card h3 | `pillars-list.tsx:19` | `text-[22px] font-medium tracking-[-.02em]` |
| Card h3 | `community-content.tsx:35` | `text-xl font-medium tracking-[-.01em]` |
| Card h3 | `tooling.tsx:64` | `text-[22px] font-semibold tracking-[-.02em]` |
| Step h3 | `getting-started-text.tsx:47` | `text-[19px] font-medium tracking-[-.01em]` |
| Docs 404 h1 | `apps/docs/src/components/not-found-content.astro:5` | `text-[clamp(32px,4vw,44px)] leading-[1.05] font-medium tracking-[-.035em]` |
| Website 404 h1 | `apps/website/src/pages/404.astro:18` | `text-4xl font-medium tracking-[-.035em] md:text-5xl` |

Docs MDX headings, from `packages/mdx/src/overrides/heading.tsx:14-19` (each one also gets `group scroll-mt-28 text-foreground`, line 25):

| Level | Classes |
|---|---|
| h1 | `mb-6 text-[clamp(32px,4vw,44px)] font-medium leading-[1.05] tracking-[-.035em]` |
| h2 | `mt-14 mb-4 text-2xl font-medium tracking-[-.02em]` |
| h3 | `mt-9 mb-3 text-lg font-semibold tracking-[-.01em]` |
| h4 | `mt-7 mb-2 text-base font-semibold` |
| h5 | `mt-6 mb-2 text-[15px] font-semibold` |
| h6 | `mt-6 mb-2 text-sm font-semibold` |

Each heading also gets a hover anchor (30): `ml-2 font-mono text-[.7em] text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100` that renders `#`.

The blog uses `font-bold tracking-tight` everywhere instead: post h1 at `layouts/post.astro:49`, index h1 at `pages/index.astro:22`, `PostCard` h2 at `:46`, 404 at `pages/404.astro:9`.

### Mono uppercase eyebrow / label

Canonical accent eyebrow (above a section h2):

```
font-mono text-[11px] leading-none font-medium tracking-[.14em] text-accent-text uppercase
```

Found at `feature-card.tsx:22`, `style-toggle.tsx:19`, `tooling.tsx:351`, `providers-diagram.tsx:185`, `command-modes.tsx:88`, `click-trace.tsx:34`, `getting-started-text.tsx:44`.

Shorter variant without `leading-none font-medium`:

```
font-mono text-[11px] tracking-[.14em] text-accent-text uppercase
```

Found at `community-content.tsx:25`, `pillars-list.tsx:16` (numbers "01".."04"), `docs/.../not-found-content.astro:4`, `website/pages/404.astro:17`. The docs breadcrumb uses it too (see §6).

Muted label variant: `font-mono text-[11px] tracking-[.14em] text-muted-foreground uppercase`. Used for:

- TOC title (`toc.tsx:72`, with `mb-3 px-4`)
- Sidebar group label (`sidebar.tsx:79`, with `px-4 pb-2`)
- Pagination label (`pagination.tsx:16`)
- Sponsor and contributor titles (`sponsor-cards.tsx:15`, `contributor-cards.tsx:18`, with `mb-3`)
- Table `th`, with `font-medium` (`table.tsx:24`)
- Card footer label: `mt-auto pt-3.5 font-mono text-[11px] font-medium tracking-[.14em] text-muted-foreground uppercase` (`community-content.tsx:10`)

Other variants:

- Hero pill: `font-mono text-[10.5px] leading-none font-semibold tracking-[.14em] text-accent-text` (`hero-content.tsx:44`).
- Small badge / tag: `rounded-[3px] border border-border px-[7px] py-[5px] font-mono text-[10.5px] leading-none font-medium tracking-[.08em] text-muted-foreground uppercase` (`style-toggle.tsx:35`).
- On a dark `bg-deep` panel: `rounded-[3px] border border-deep-border px-2 py-1.5 font-mono text-[10.5px] ... tracking-[.1em] text-deep-foreground uppercase` (`getting-started-text.tsx:22`).
- File-header strip: `border-y border-border bg-card px-4 py-[9px] font-mono text-[11px] leading-none font-medium tracking-[.06em] text-muted-foreground` (`tooling.tsx:56`).

### Body text

- Docs article (`docs.astro:72-73`): `text-base leading-[1.7] text-foreground`.
- Paragraph override (`paragraph.tsx:5`): `text-base leading-[1.7] text-foreground [&:not(:first-child)]:mt-4`.
- Lists (`list.tsx:5`, `:9`):
  - `ul`: `my-4 ml-6 list-disc text-base leading-[1.7] marker:text-muted-foreground [&>li]:mt-1.5`
  - `ol`: same, with `list-decimal ... marker:font-mono marker:text-[13px] marker:text-muted-foreground`
- Landing lead text:
  - `max-w-[33em] text-lg leading-[1.65] text-muted-foreground` (hero, `hero-content.tsx:58`)
  - `mt-4 max-w-[36em] text-muted-foreground` (sections, `feature-card.tsx:28`)
- Card body: `text-[14.5px] text-muted-foreground` (`community-content.tsx:36`); `text-[15px] text-muted-foreground` (`tooling.tsx:65`).

### Links

- Prose link (`packages/mdx/src/overrides/link.tsx:15`): `text-accent-text underline-offset-4 hover:underline`. External links (`http…`) get `target="_blank" rel="noopener noreferrer"`.
- Nav / muted link: `text-muted-foreground transition-colors hover:text-foreground` (header cells, TOC, footer links `site-footer.tsx:28`).
- Focus ring used everywhere: `focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary`. Detached buttons use `focus-visible:outline-offset-2` instead.

### Buttons (landing)

Base (`hero-content.tsx:9-10`):

```
inline-flex items-center gap-2.5 rounded-[5px] border px-[18px] py-3.5 text-sm leading-none font-semibold transition-[filter,border-color] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary
```

- Primary adds `border-primary bg-primary text-primary-foreground hover:brightness-110`.
- Secondary adds `border-border bg-card text-foreground hover:border-foreground`.
- The final CTA (`final-cta-content.tsx:5`) and the website 404 use the same base without `rounded-[5px]`.

## 3. Color tokens (`packages/ui/src/styles/globals.css`)

Tokens are declared with `@theme static` (7-89), so they exist both as CSS variables and as Tailwind utilities. Dark mode is the `.dark` class (91-128), using `@custom-variant dark (&:where(.dark, .dark *))` (5). The class is set by an inline script that reads the `theme` cookie (light / dark / system) in every app's base layout.

| Token | Light | Dark |
|---|---|---|
| background | #fbfcfc | #0c0f11 |
| foreground | #111518 | #ecf0f2 |
| card | #ffffff | #111518 |
| primary | #0474a7 | #1ea2c2 |
| primary-foreground | #ffffff | #031821 |
| muted / secondary / accent | #f3f6f7 | #161b1e |
| muted-foreground | #667178 | #8b979e |
| border / input | #e3e8ea | #232a2e |
| ring | #0474a7 | #1ea2c2 |
| destructive | #c8432b | #ee7259 |
| **soft** | #f3f6f7 | #161b1e |
| **accent-text** | #0474a7 | #5ed8f0 |
| deep | #0a2b3d | #0a2533 |
| deep-border | #174257 | #163a4c |
| deep-foreground | #e8f3f8 | (no dark override) |
| deep-muted | #8fb3c4 | (no dark override) |
| ok | #14885a | #3cc48a |
| warn | #b7791f | #e0a84a |
| bad | #c8432b | #ee7259 |
| rock-1..4 | #eef1f2 / #e2e7e9 / #d3dadd / #c2cbcf | #14191c / #192024 / #1f282d / #263137 |
| term | #262b35 | #1a1e25 |
| term-* (foreground, muted, yellow, green, blue, red) | as defined at 42-47 | (no dark override) |
| feat-welcome / poll / feedback | #1e9e8f / #7c5cd6 / #c9801f | #3cc4b4 / #a68bf0 / #e6a24a |

- Radii: `--radius-sm` .25rem, `-md` .375rem, `-lg` .5rem, `-xl` .75rem. In practice the Mineral pieces use literal values: `rounded-[5px]` for frames and buttons, `rounded-[3px]` for inline code and badges.
- Base layer (130-139): `* { @apply border-border }`, so a bare `border` takes the border color.
- Global `.prose :not(pre) > code` rule (150-157): muted background, `radius-sm`, `0.8125em`, weight 500. It applies only under a `.prose` class.
- Tokens actually used: `text-accent-text` for eyebrows, links, icons and arrows; `text-primary` only in the blog. The docs and landing use `bg-primary` / `border-primary` for solid CTAs, the active-tab underline and the TOC active bar. Other common ones: `bg-soft` for hover fills and table heads, `bg-card`, `text-muted-foreground`, `border-border`. `bg-muted` appears only in the blog and in older ui pieces.

App CSS files:

- `apps/website/src/styles/globals.css`: the ui import plus `@source` for ui.
- `apps/docs/src/styles/globals.css`: the ui import, `@source` for ui and mdx, `html { scrollbar-gutter: stable }`, and Shiki line styles.
- `apps/blog/src/styles/globals.css`: the ui import, `@source` for ui and mdx, plus custom `.prose table` rules (7-53) and `.scrollbar-hide`.

## 4. Card patterns

### Docs `CardGroup` / `Card` (`packages/mdx/src/components/card-group/`)

The group is a hairline grid inside a rounded frame. `card-group.astro:25-28`:

```html
<div class="my-6 overflow-hidden rounded-[5px] border border-border">
  <div class:list={['-mr-px -mb-px grid grid-cols-1', colClass]}>  <!-- colClass = md:grid-cols-{cols}, default 2 -->
    <slot />
  </div>
</div>
```

Each card is an `<a>` when `href` is set, otherwise a `<div>`. `card.astro:15-35`:

```
group flex min-w-0 flex-col gap-2 border-r border-b border-border px-5 py-5 transition-colors
+ (href) hover:bg-soft focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary
```

- Header row: `flex items-center gap-2.5`.
  - Optional icon: `<Icon icon className="size-4 shrink-0 text-accent-text">`.
  - Label: `text-base font-semibold text-foreground`.
  - Arrow when `href` is set: `ml-auto font-mono text-[13px] text-muted-foreground transition-[color,transform] group-hover:translate-x-0.5 group-hover:text-accent-text` (renders `→`).
- Body: `text-[14.5px] leading-normal text-muted-foreground [&_p]:mt-0 [&_p]:text-[14.5px] [&_p]:leading-normal [&_p]:text-muted-foreground`.
- Hover: `bg-soft` fill, arrow nudges right and turns accent.

### Landing feature card (`apps/website/src/components/landing/feature-card.tsx:5-14`)

```html
<article className="col-span-2 flex min-w-0 flex-col gap-[22px] border-r border-b border-border px-[26px] pt-[26px] pb-7 max-[900px]:col-span-6 max-[900px]:border-r-0 max-[900px]:px-5">
  <h3 className="text-[15.5px] leading-[1.55] font-normal text-muted-foreground">{title /* bold lead: <b className="font-semibold text-foreground"> */}</h3>
  <div className="mt-auto min-w-0 font-mono text-xs leading-normal text-foreground">{mock}</div>
</article>
```

- It sits in `grid grid-cols-6 [&>astro-island:last-child_article]:border-r-0` (`features.astro:18`).
- No hover state.
- The cards have no frame of their own. The section borders plus the `<main>` column's `border-x` close them.

### Landing community card (link cells with hover; `community-content.tsx:11-12`)

```
flex min-w-0 flex-col gap-2.5 border-b border-border px-[26px] py-7 transition-colors last:border-b-0 hover:bg-soft focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary min-[901px]:border-r min-[901px]:border-b-0 min-[901px]:last:border-r-0
```

- Grid: `grid border-b border-border grid-cols-1 min-[901px]:grid-cols-3`.
- Children: h3 `text-xl font-medium tracking-[-.01em]`, p `text-[14.5px] text-muted-foreground`, and the mono footer label `... →`.

### Pillar cell (`pillars-list.tsx:14`)

```
flex min-w-0 flex-col gap-1.5 border-r border-border px-6 py-[22px] last:border-r-0
```

Plus responsive border rules. Children: eyebrow number, h3, and `font-mono text-xs leading-[1.4] text-muted-foreground`.

### Docs pagination (`apps/docs/src/components/pagination.tsx`)

- Frame (22): `mt-16 grid grid-cols-1 overflow-hidden rounded-[5px] border border-border sm:grid-cols-2`.
- Cell (14-15): `group flex min-w-0 flex-col gap-1.5 px-5 py-4 transition-colors hover:bg-soft focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary`.
- Label (16): muted mono eyebrow, rendering `← {previous}` or `{next} →`.
- Title: `text-[15px] font-medium text-foreground`.
- The next cell adds `border-t border-border text-right sm:items-end sm:border-t-0 sm:border-l`, plus `border-t-0` when there is no prev. An empty slot renders `<div className="hidden sm:block" />` (prev side) or `hidden border-l border-border sm:block` (next side).
- Props: `{ prev, next: {title, href} | null; labels: {previous, next} }`.
- The only import is `cn` from `@explainer/ui`, so it can be copied as-is.

### Other

- `@explainer/ui` `Card` (`packages/ui/src/components/card.tsx:8`): shadcn style, `rounded-lg border bg-card text-card-foreground shadow-sm`. It is not used in the Mineral style.
- The blog's `PostCard.astro` uses `rounded-xl`, a gradient overlay, `bg-primary/10` tag chips and a JS slide animation.
- `HeroSection.astro` is not imported anywhere in `apps/blog/src`.

## 5. Docs `TableOfContents` (`apps/docs/src/components/toc.tsx`)

Props (10-16):

```ts
{ headings: TocHeading[]; title: string; contributorsTitle: string; sponsorsTitle: string; contributors?: Contributor[] }
```

`TocHeading` is `{ depth, slug, text }`, the same shape as Astro's `render()` headings.

Behavior:

- Filters to depth 2–3.
- An `IntersectionObserver` with `rootMargin: '-80px 0px -75% 0px'` tracks the active heading. A scroll listener forces the last heading active near the page bottom (42-49).
- h3 entries are numbered `"1. text"`, and the counter resets at each h2 (59-68).
- Returns `null` when there are no headings.

Classes:

- `nav` (71): `sticky top-(--header-height,4rem) hidden h-[calc(100vh-var(--header-height,4rem))] w-52 shrink-0 overflow-y-auto border-l border-border py-8 xl:block`
- Title (72): `mb-3 px-4 font-mono text-[11px] tracking-[.14em] text-muted-foreground uppercase`
- Item (78-84): `block py-1 pr-3 text-[13px] leading-snug transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary` + `pl-7` (h3) or `pl-4` (h2).
  - Active: `text-foreground shadow-[inset_2px_0_0_var(--color-primary)]`
  - Inactive: `text-muted-foreground hover:text-foreground`
- Then `<SponsorCards sponsors={defaultSponsors} title={sponsorsTitle} className="mt-6 border-solid px-4 pt-5" />` and `<ContributorCards ... className="mt-6 border-solid px-4 pt-5" />`.

Can it be copied into the blog?

- **Imports:** yes. Its only imports are `cn, defaultSponsors, SponsorCards, ContributorCards, type Contributor` from `@explainer/ui` (exported at `packages/ui/src/index.ts:1,27-30`) and React. The blog already depends on `@explainer/ui`.
- **Layout:** it is meant to be a flex child of the framed body row. It draws its own `border-l`, uses a full-height sticky column, and appears only at `xl:`. It reads `--header-height` and falls back to 4rem. On the blog the header is 49px (no ProjectTabs), so that variable should be set, or the fallback accepted.
- **Contributors:** the docs layout fetches them with `sortContributors(await fetchContributors({ token: import.meta.env.GITHUB_TOKEN }), 'contributions')` (`docs.astro:65-68`). Both functions are exported from `@explainer/ui`.
- **Mounting:** the docs wrap it in `<div transition:animate="none">` with `client:load`.

The current blog TOC (`apps/blog/src/components/TableOfContents.tsx`) differs:

- Props: `{ headings, locale, author }`.
- `nav`: `sticky top-24 h-fit`; title `text-sm font-medium mb-3`; list `border-l border-border space-y-0.5`.
- Item: `-ml-px border-l-2`; active state is `border-primary text-primary font-medium`.
- No h3 numbering, no bottom-of-page handling.
- It includes `AuthorCard`, then `SponsorCards` with default classes (dashed border).

## 6. Docs article / prose styling

**No typography plugin.** `@tailwindcss/typography` is not installed anywhere: `git grep typography` finds nothing and it is missing from `apps/blog/package.json`. So `prose prose-neutral dark:prose-invert max-w-none` in `apps/blog/src/layouts/post.astro:74` generates nothing. The built `apps/blog/dist/_astro/*.css` has no `prose-invert`. The only `.prose` rules that apply are:

- the hand-written `.prose table` / `thead` / `tbody` rules in `apps/blog/src/styles/globals.css:7-53`;
- `.prose :not(pre) > code` from the ui `globals.css`.

The docs `<article>` has no prose class. Styling comes entirely from the MDX component overrides plus `articleClass` (`docs.astro:72-73`):

```
text-base leading-[1.7] text-foreground [&_:not(pre)>code]:rounded-[3px] [&_:not(pre)>code]:border [&_:not(pre)>code]:border-border [&_:not(pre)>code]:bg-soft [&_:not(pre)>code]:px-[0.35em] [&_:not(pre)>code]:py-[0.1em] [&_:not(pre)>code]:font-mono [&_:not(pre)>code]:text-[0.875em]
```

The comment at line 71 says inline code is styled from the article because the React overrides receive MDX children as a slot. The rendered `<article>` also carries `data-pagefind-body`.

Override mapping in docs (`apps/docs/src/pages/[...slug].astro:122-130`):

- h1–h6 → `H1`–`H6`
- `a` → `Link`, `p` → `Paragraph`, `ul` / `ol` → `UnorderedList` / `OrderedList`
- `pre` → `Pre`, `code` → `Code`, `blockquote` → `Blockquote`
- `table` / `thead` / `tr` / `th` / `td` → `Table` / `TableHead` / `TableRow` / `TableHeaderCell` / `TableCell`
- plus `Callout, Steps, Step, CodeGroup, CardGroup, Card, Preview*, MathBlock, MermaidBlock`

The blog (`apps/blog/src/pages/[locale]/[slug].astro:47-52`) maps the same h, a, p, ul, ol, pre, code and blockquote overrides plus `MathBlock` and `MermaidBlock`. It does **not** map the table overrides or `Callout`, `Steps`, `CardGroup` and the other components.

Override classes:

- **Table** (`packages/mdx/src/overrides/table.tsx`):
  - wrapper `my-6 overflow-x-auto rounded-[5px] border border-border`
  - table `w-full border-collapse text-left text-sm leading-normal`
  - thead `bg-soft`
  - tr `border-b border-border last:border-b-0`
  - th: mono eyebrow, `border-b border-border px-4 py-2.5 ...`
  - td `px-4 py-2.5 align-top text-foreground`
- **Code frame** (`overrides/pre/code-frame.astro:23-30`): `code-block my-6 rounded-[5px]` + `codeBlockClasses.frame`. From `packages/ui/src/lib/code-block.ts:8-10`:
  - frame `overflow-hidden border border-border bg-card`
  - header `border-b border-border bg-card px-3 py-1.5 font-mono text-xs text-muted-foreground`
  - body: `text-[13px]`, Shiki light background #F6F8FA, dark background #303446
- **Callout** (`callout.astro:41-53`):
  - box `callout my-6 rounded-[5px] border border-border bg-soft px-4 py-3.5`
  - title `flex items-center gap-2 font-mono text-[11px] font-medium tracking-[.14em] uppercase` + a variant color (info `text-accent-text`, warning `text-warn`, danger `text-bad`, success `text-ok`, note `text-muted-foreground`)
  - body `mt-2 text-[15px] leading-[1.65]`
- **Blockquote** (`overrides/blockquote/blockquote.astro:5`): `relative my-8 rounded-lg border bg-muted/30 px-8 py-6` with a round `bg-primary` quote badge. This is an older style, not in the Mineral vocabulary.
- **Steps** (`steps/step.astro:21`): number circle `size-[30px] rounded-full border-[1.5px] border-primary bg-background font-mono text-[13px] font-semibold text-accent-text`.

**Breadcrumb / eyebrow above the title** (`docs.astro:162-175`). It is shown only when `breadcrumb.length > 1` and drops the last item:

```html
<nav class="mb-4 flex items-center gap-1.5 font-mono text-[11px] tracking-[.14em] text-accent-text uppercase">
  {i > 0 && <span class="text-muted-foreground">/</span>}
  <a class="underline-offset-4 hover:underline">…</a> | <span>…</span>
</nav>
```

The docs page title is the `# Title` written in the MDX body, rendered by the `H1` override; the frontmatter title is not rendered (e.g. `apps/docs/src/content/docs/decouvrir/default/fr/demarrage-rapide.mdx:13`). The blog renders the title from frontmatter in `post.astro:49`.

**Pagination** is rendered after the article: `<Pagination prev next labels={{previous, next}} />` (`docs.astro:196`). Classes are in §4.

## 7. SiteHeader / SiteFooter usage per app

`SiteHeader` props (`packages/ui/src/components/site-header.tsx:4-13`): `links`, `labels`, `getStartedHref`, `locale`, `onLocaleToggle(next)`. Links come from `siteHeaderLinks(appUrlOverrides)` and labels from `siteHeaderLabels(locale)`.

Header cells (15-16):

```
hidden items-center border-l border-border px-4 text-[13.5px] whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground ... md:flex
```

- Logo (25): `flex items-center gap-2 px-4 text-[15px] font-semibold text-foreground` with `/logo.svg` at `h-5 w-[18px]`.
- EN/FR toggle: `font-mono text-[13px]`.
- `ThemeMenu`.
- "Get started" cell (50): `flex items-center bg-primary px-5 text-[13px] font-semibold whitespace-nowrap text-primary-foreground transition-opacity hover:opacity-90`.
- The header is sticky with `z-10`.

| App | Wrapper and mount | Persist | `getStartedHref` | Locale toggle | Footer |
|---|---|---|---|---|---|
| **website** | `site-nav.astro:11`: `<LandingHeader client:load />`. `LandingHeader` (`landing-header.tsx`) renders `SiteHeader` directly in `<body>` before `<main>` (`index.astro:26`). No extra wrapper; the header's own `sticky z-10` applies. | none | `"/#build"` | sets the cookie, updates `<html lang>`, dispatches `locale:change` (no navigation) | `site-footer.astro`: `<FooterContent client:visible />`, i.e. `SiteFooter` with copyright and tagline, **no links, no `border-t`** |
| **docs** | `Header` (`apps/docs/src/components/header.tsx:32`) wraps everything in `<div className="sticky top-0 z-50 w-full bg-background">`. Inside: `SiteBar` (`site-bar.tsx`, which calls `SiteHeader`), then `ProjectTabs` (`h-10`, framed column, mono uppercase tabs; active tab `border-b-2 border-primary font-medium text-foreground`, inactive `border-transparent text-muted-foreground hover:text-foreground`; the mobile menu trigger sits at the start of this bar). Header height is 90px. The 404 uses `SiteBar` alone. | `client:load transition:persist transition:animate="none"` (`docs.astro:141-143`) | `findPageHref(... 'decouvrir/default/{locale}/demarrage-rapide')`, falls back to `links.quickstart` | sets the cookie, navigates to `localeSwitchUrls[next] ?? links.home` | `Footer` (`footer.tsx`): `SiteFooter className="border-t"`, links GitHub / Discord / pub.dev / Changelog |
| **blog** | `BlogNavbar` (`apps/blog/src/components/blog-navbar.tsx`) renders `SiteHeader` directly in `<body>`, with no wrapper and no second bar. Header height is 49px. | `client:load transition:persist` (no `transition:animate="none"`) (`layouts/base.astro:67`) | `links.quickstart` | listing page: toggles `[data-locale]` visibility, dispatches `locale:change` and `tags:filter`; post page: navigates to `localeSwitchUrls[next]` | `SiteFooter` inline in `base.astro:71-80`, `className="border-t"`, links GitHub / Discord / RSS (`/${locale}/rss.xml`) |

Visual framing differences:

- **Website:** header column, then `<main>` in the same 1160px `border-x` column. The sections' own `border-b` give the horizontal rules, and the footer joins the column with no `border-t`.
- **Docs:** header column, then the ProjectTabs column, then the 3-column body row in the same 1160px `border-x`, then a footer with `border-t`.
- **Blog:** header column, then a `max-w-6xl px-6 py-10` main with no side rules, then a footer with `border-t` and `border-x`. The header and footer columns therefore have vertical rules that the content area does not continue.

The blog's sticky offsets assume a taller header than it has. The post TOC and share buttons use `top-24` (96px) against a 49px header, and headings use `scroll-mt-28` (112px, from the shared override).