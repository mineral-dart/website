# English translation of the three apps — design

Date: 2026-12-15
Status: awaiting approval

## Intent

Mineral's landing, docs and blog must be fully usable in English. Today the landing is already bilingual (English by default), the blog UI has an English dictionary but only French articles, and the docs exist only in French (44 pages, 5 sections).

## Goals

- Every docs page, both blog articles and every UI string exist in English, written as native English, not word for word.
- English docs use English URLs (`/en/discover/quickstart`, `/en/tooling/hot-reload`), French URLs stay unchanged.
- The EN/FR switch keeps the reader on the same page in all three apps.
- English code samples (bot messages, comments) in `tools/snippets`, checked by `dart analyze` like the French ones.

## Non-goals

- Changing French content or French URLs.
- Redirects from French paths under `/en/`.
- New pages or new articles.

## Anti-goals

- A page that exists in one language only without a working fallback.
- English text that changes a technical claim (translation must keep every fact, link target and code behaviour).

## Decisions (user)

- English URLs (option 1), English snippet versions (option 1).

## Approach for English URLs (my call)

1. **Mirror files, translate URL segments (chosen).** English pages live at the same file paths as French ones (`decouvrir/default/en/demarrage-rapide.mdx`). A slug map turns each path segment into its English URL form: `_meta.json` gets `"slug": { "en": "discover" }` (and a localized `"title": { "en": "Discover" }`), pages get a `slug` frontmatter key. `buildHref` uses the map for the page's locale. The locale switch already compares file paths, so it keeps working with no extra mapping.
2. Per-page `permalink` on English pages plus a translation key for the switch. Rejected: two mechanisms to keep in sync, and section/tab URLs would not change.
3. Rename the folders to English and give French pages French slugs. Rejected: touches every French URL and file.

## Parts

- **Docs core**: slug map in `apps/docs/src/lib/docs.ts` (unit tests), localized section titles, root `/` redirects by cookie then browser language (fallback English), header "Get started" link per locale (`packages/ui/src/lib/site-header.ts`).
- **Docs content**: 44 English pages mirroring the French tree, with `slug` frontmatter and English `{/* source */}` comments kept; internal links point to English URLs.
- **Snippets**: English copies under `tools/snippets/lib/docs_en/` and `tools/snippets/docs_en/` (same file names), referenced by the English pages.
- **Blog**: the two articles in `posts/en/` with the same slugs; English UI strings checked; listing shows English posts for English visitors.
- **Landing**: audit for remaining French strings and French-only docs links; links follow the visitor's locale.

## Verification

- docs and blog unit tests, `dart analyze` on all snippets, three builds green.
- Link check on both locales of docs and blog (0 broken), every FR page has its EN twin and the switch lands on it.
- No French text left on English pages (spot grep for common French words plus a reviewer read).
- Visual pass on a sample of EN pages, light and dark, 400 and 1440 px.

## Left to the builder

- English slugs and titles for each page (short, conventional docs vocabulary).
- Exact English UI copy.
