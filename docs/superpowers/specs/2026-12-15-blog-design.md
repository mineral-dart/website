# Mineral blog — design

Date: 2026-12-15
Status: user answers folded in, awaiting approval

## Intent

`apps/blog` is still the Explainer template: Explainer demo posts, Explainer wording, and its own look (`max-w-6xl` column, bold headings, rounded hover cards). The landing (`apps/website`) and the docs (`apps/docs`) now share the Mineral identity. The blog must look like part of the same site: same header, same framed column, same type and colours, and it must carry real Mineral content instead of demo posts.

## Goals

- The blog uses the same UI elements as the landing and the docs, and its header is visually identical to theirs.
- The two articles of the old site (`../website_old/content/blog/`) are migrated, in French.
- No user-visible "Explainer" anywhere in the blog (chrome, metadata, RSS, author card, content).

## Non-goals

- English articles. The blog keeps its locale mechanism (`posts/{fr,en}/`), but only French posts are published in this pass.
- Extracting shared components into `packages/ui` (approach B, rejected by the user).
- New blog features: pagination, tag pages, comments, newsletter.
- Writing a new article (for example a v5 announcement).

## Anti-goals

- A blog that looks like a third design next to the landing and the docs.
- Presenting removed Mineral APIs as current. Old code is fine only when it is clearly marked as history.
- A French locale that shows an empty page.

## Approaches

1. **Restyle the blog in place (chosen by the user).** Keep the blog's pages and components, replace their classes with the Mineral vocabulary copied from the landing and docs. Docs-only pieces (TOC) are copied, not shared. Cost: the framed column class string is duplicated once more.
2. Extract shared primitives into `packages/ui`, then build the blog from them, and switch docs and landing to them. Single source of style, but touches the two finished apps. Rejected by the user.
3. Build the blog on the docs layout. Fast for post pages, but the listing has no docs equivalent and the blog would inherit docs-only parts (project tabs). Rejected.

## Reference material

Recon reports (2026-12-15), kept next to this spec:

- `docs/superpowers/specs/assets/blog-recon-style.md` — Mineral visual vocabulary with exact class strings and file:line (frame, type scale, eyebrows, colours, cards, TOC, prose, pagination, header/footer per app).
- `docs/superpowers/specs/assets/blog-recon-blog.md` — map of `apps/blog` today (every page, component, i18n key, Explainer string, MDX pipeline, thumbnails).
- `docs/superpowers/specs/assets/blog-recon-articles.md` — the two old articles checked line by line against core `1765e699`: outline, syntax to convert, link mapping, every code block and claim marked still-true / changed.

The builder copies class strings from the style report, not from memory.

## Design

### Frame and chrome (all blog pages)

- Header: keep `BlogNavbar` → `SiteHeader` (already the same component as landing and docs). Nothing in the header changes. The header looks identical once the page below it uses the same column.
- `<main>`: `mx-auto w-full max-w-[1160px] flex-1 border-x border-border` (landing `index.astro:27`). Inner padding lives in sections, as on the landing.
- Footer: `SiteFooter` with `className="border-t"` (as docs). Links: GitHub, Discord, RSS.
- Body classes unchanged (already identical in the three apps).
- Port the docs dev fix: `optimizeDeps.include` list and `devToolbar: { enabled: false }`, `server.hmr.clientPort` set to the blog port 4322 (docs `astro.config.ts`). Without it the blog islands can fail to hydrate in dev ("Invalid hook call", stale header).

### Listing (`/`)

- Server-rendered in French: `defaultLang` becomes `fr`. The client locale switch keeps working; a locale with no published post falls back to French (fix the current blank-grid case: `supportedLocales` must count published posts only).
- Intro block in landing style: accent mono eyebrow ("Blog"), h2-size title in the landing section style, one sentence of description, `border-b`, landing section padding.
- Tag filter restyled: mono uppercase toggles in the eyebrow vocabulary, search input in the docs search style.
- Post grid: cells separated by border rules inside the column (like `pillars-list` / docs card-group), not floating rounded cards. Each cell: cover image (16:10), muted mono eyebrow with date and reading time, title (`font-medium`, negative tracking), short description always visible, tags as small mono labels. Hover: the docs card hover (border/colour shift), no sliding panel. Drop the PostCard height-measuring script.
- Dates formatted in the post's own locale (today they are always English).

### Post page (`/fr/<slug>`)

- Layout like a docs page without the left sidebar: main column (docs `<main>` padding) and the docs TOC rail on the right (`border-l`, copied from `apps/docs/src/components/toc.tsx`).
- Above the title: accent mono eyebrow (back link "Blog" + date + reading time), as the docs breadcrumb.
- Title and description with the docs MDX h1 scale; tags as mono labels.
- Cover image under the header when `cover` is set.
- Body: the `@explainer/mdx` overrides already used by docs (headings, links, code, callouts, mermaid). Remove the `prose prose-neutral` wrapper if the overrides already style the content (check against a docs page).
- Author card and share buttons restyled into the TOC rail and the end of the article (mono labels, square bordered buttons). Author title becomes "Créateur de Mineral".
- Previous / next post links at the end, using the docs `pagination` component markup.

### 404, metadata, RSS

- 404 in French, docs 404 markup (`not-found-content.astro`), link back to the blog.
- `config.ts` description, RSS title and description, unused `footer.text`: Mineral wording, no "Explainer".
- `remark-docs-links`: match the real docs sections (`/(fr|en)/(decouvrir|guides|discord|outillage|deploiement)/…`) and prefix `PUBLIC_DOCS_URL`.
- Remove the unused `HeroSection.astro` and the dead exports in `lib/posts.ts`.

### Content

- Delete the six Explainer demo posts (`posts/{en,fr}/*`).
- Add `posts/fr/<slug>.mdx` for the two old articles, in French, `status: published`, `author: leadcode_dev`, dates from the old `publishedAt` (2025-10-07 and 2024-01-01).
- No `cover`: the generated thumbnail (French title and description, site style) is the card image and the OG image (user decision: the old covers print the English title).
- Slugs in English, the old permalinks: `improve-your-productivity-with-hmr` and `data-structure-migration` (user decision). No redirects from the old `/blog/*` URLs.
- Syntax conversion: `> [!important|warning|note]` → `:::callout{variant=...}`; `:::code-group labels=[main.dart]` → fence meta `` ```dart [main.dart] ``; the `mermaid.ink` image → a native `mermaid` block (source decoded in the articles report); old `/docs/api/hmr` → `/fr/outillage/hmr`, `/docs/api/commands` → `/fr/guides/commandes/slash-commands`.
- **Full update to Mineral 5 (user decision).** Both articles keep their subject, structure where it still holds, and author's voice, but every part that describes removed behaviour is rewritten for the current core:
  - HMR: the parent/child two-process model, `setHmrDevPort`, the `SendPort` `main` signature and the sequence diagram are replaced by the current model (`package:hmr` 2.x runs the bot as one process attached to the Dart VM service and patches code in place; gateway connection and in-memory state survive a hot reload; a hot restart relaunches and reconnects; `hmr: entrypoint:` key in `pubspec.yaml`; `dart run hmr`). New diagram if one helps. Source of truth: core `CHANGELOG.md` 5.0.0 (lines ~263-297), `../core/packages/core/pubspec.yaml`, hmr 2.1.0 README, docs page `outillage/default/fr/hmr.mdx`. The Discord 1000 IDENTIFY/24h argument stays, reframed: a hot reload no longer reconnects.
  - Data structure: the history of the v3 design may stay as history; all code shown as the current way uses `events.guild`, `GuildMessage`, `reply(MessageBuilder…)`, current `resolve*` signatures (and mentions `force`). The cache diagram becomes a native mermaid block. Nuance the "no cache dependency" claim (voice events need a cache, `outillage/cache.mdx:16`).
  - Factual errors fixed: Vite was created by Evan You; `package:hmr` targets command-line Dart apps (no Flutter claim).
  - Every claim about Mineral is checked against `../core` and the docs; every Dart block presented as current compiles (`dart analyze` in `tools/snippets` or a scratch package against `../core`). Each MDX file gets a `{/* source: ... */}` comment like the docs pages.

## Verification

- `pnpm build` in `apps/blog` with `PUBLIC_BLOG_URL` set: green, no warnings.
- No user-visible "explainer" in `apps/blog/dist` (case-insensitive grep, excluding package names in scripts).
- Every internal link in the built blog resolves; every docs link points to an existing docs page.
- Visual pass, light and dark, 1440 px and 400 px: listing, both posts, 404. No horizontal page scroll. Header pixel-aligned with the docs header (same column edges).
- Dev server: islands hydrate on a cold Vite cache; navigating listing → post → listing keeps the header in sync.

## Decisions from the user (2026-12-15)

- Approach: restyle in place (A).
- Articles: French only for now; English later.
- Out-of-date content: full update to Mineral 5.
- URLs: English slugs (old permalinks), no redirects.
- Covers: generated thumbnail, old images not used.

## Left to the builder

- Exact copy (French UI strings, eyebrow texts), within the vocabulary above.
- Tags for the two articles.
- Whether the share buttons live in the TOC rail or only at the end of the article on narrow screens.
