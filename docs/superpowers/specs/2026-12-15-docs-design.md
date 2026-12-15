# Mineral documentation — design

Date: 2026-12-15
Status: draft, awaiting approval

## Intent

`apps/docs` still documents the Explainer template. Mineral (`../core`, v5.1.0) needs a documentation that takes a visitor from the landing page to a first bot, then supports them as the bot grows. The first part is product-oriented: why Mineral and what you can build, before any setup.

## Goals

- Guide-style documentation of Mineral 5.1 in `apps/docs`, project `mineral`, single version (`default`).
- **French first.** English comes in a later pass, page for page.
- Every code sample compiles against `../core` (same mechanism as the landing: `tools/snippets/`, `dart analyze`).
- Same identity as the landing (palette and fonts already shared through `packages/ui`).

## Non-goals

- Hand-written API reference for every Discord entity: guides link to the generated API docs on pub.dev (`https://pub.dev/documentation/mineral/latest/`).
- English pages in this pass.
- Versioned docs.

## Anti-goals

- Claims not backed by the core source (or an official external doc for comparisons).
- Invented numbers presented as facts.
- Code samples typed directly in MDX without going through `tools/snippets/`.

## Approaches considered

1. **MDX pages in `apps/docs` with the existing components (chosen).** Keeps search, navigation, theme and locale switching.
2. Pages generated from the code. Gives a reference, not guides; rejected.
3. A separate docs app. Loses the shared search, navigation and theme; rejected.

## Structure (French titles are drafts)

1. **Introduction** (product-oriented)
   - Qu'est-ce que Mineral — what you build, for whom, what the framework handles for you.
   - Pourquoi Mineral — principles (one class per feature, types everywhere, built-in tooling) and the verified Discord.js / Nyxx / Mineral comparison.
   - Ce que vous pouvez construire — gallery from the 7 core example bots (welcome, poll, feedback, autocomplete, scheduled events, soundboard, global states), each card linking to its guide.
   - Comment ça marche — the mental model in one diagram (Discord event → client → the class that declared it → reply).
   - Démarrage rapide — first bot in 5 minutes, 3 steps.
2. **Concepts** — client and ClientBuilder, providers and lifecycle, container, global states.
3. **Commandes** — slash commands (class / function), options and choices, translations, file-based definitions, subcommands and groups, autocomplete, context-menu commands, error handling.
4. **Events** — listening (class / function), guild vs private, list of events.
5. **Composants** — buttons, select menus, modals, routing by `customId`.
6. **Travailler avec Discord** — messages and embeds, guilds, members, roles, channels, threads, polls, moderation (guides, links to pub.dev for details).
7. **Outillage** — HMR, environment, logger, placeholders, cache (memory / external), tests (`mineral_test`, preview).
8. **Déploiement** — production configuration.

## Rules

- Content path: `apps/docs/src/content/docs/mineral/default/fr/…`, `_meta.json` per group (title, icon, order).
- The Explainer docs (`content/docs/explainer/`) are removed.
- With only `fr` present, the docs root redirects to French and the locale switcher shows French only (existing behaviour of `apps/docs/src/pages/index.astro`). Landing visitors in English land on French docs until the English pass.
- File-based command definitions: document JSON until the core YAML bug is fixed (https://github.com/mineral-dart/mineral/issues/517); mention YAML once it is.
- Each page states facts traceable to a core file; anything unverified is flagged in the plan's verification step, not shipped.

## Left to the builder

- Exact page titles and order inside each group.
- Which MDX components each page uses.
- Diagrams (Mermaid) where a mechanism needs one.

## Decisions taken after the builder check (author's calls, open to correction)

- **Branding and links**: the docs app's Explainer branding (navbar, footer, page titles, `docs/src/config.ts`) becomes Mineral. The landing's "Docs" link already points at the docs app root (`getAppLinks`), which redirects to the first French page; no landing change needed.
- **Snippets**: docs reuse the `tools/snippets` package (one pubspec, one `dart analyze`). Docs files live in `tools/snippets/lib/docs/<group>/…`, with `// #region` markers. MDX pages embed them through a docs `Snippet` component (`import src from '…?raw'` + `extractRegion`), rendered by Shiki at build time with the same themes as the landing (github-light / catppuccin-frappe).
- **Core version**: `tools/snippets` keeps its path dependency on `../core`; the verification step asserts `packages/core/pubspec.yaml` says `version: 5.1.0`. If core moves past 5.1.0 before the docs ship, stop and ask.
- **Comparison page**: reuses the landing's fact-checked comparison (Guild vs DM, slash command sync, cache) and its sources; no new comparison criteria.
- **Gallery links**: welcome → Events; poll → Composants (boutons) + Global states; feedback → Composants (modals); autocomplete → Commandes (autocomplete); scheduled events → Events; soundboard → Travailler avec Discord; global states → Concepts. Each card also links the example's source on GitHub (`mineral-dart/mineral/tree/main/packages/core/example/<name>`).
- **Topics not found in core**: before writing a page, the writer confirms the feature exists in `../core` (file path noted in the page's source comment). A topic that does not exist is dropped from the structure and listed in the final report; nothing is marked "planned".
- **French-only behaviour**: the plan includes a check that, with only `fr` content, the docs root redirects to French and the locale switcher does not offer English; if it does, fix it in `apps/docs`.

## Horizontal navigation (user decision, 2026-12-15)

The docs use Explainer projects as horizontal tabs (like ferriskey.rs): one project folder per tab, each with its own sidebar.

| Tab (project folder) | Title / icon in `_meta.json` | Sidebar groups |
|---|---|---|
| `decouvrir` | Découvrir / compass | the Introduction pages (no sub-groups) |
| `guides` | Guides / book-open | Concepts, Commandes, Events, Composants |
| `discord` | Discord / message-square | Messages, guildes, membres, rôles, salons, threads, sondages, modération, voix |
| `outillage` | Outillage / wrench | HMR, environnement, logger, placeholders, cache, tests |
| `deploiement` | Déploiement / rocket | Production |

Paths become `apps/docs/src/content/docs/<tab>/default/fr/…`. The tab bar must show each project's `_meta.json` `title` and `icon` (today it shows the folder name). Tab order follows an `order` field in each project's `_meta.json`.

## Target version (user decision, 2026-12-15)

The docs describe the **next Mineral release** (`main` of `mineral-dart/mineral`), not the published 5.1.0. Snippets are analysed against `../core` at its current `main` commit. Warnings say "Dans la version actuelle de Mineral" instead of naming 5.1.0; the final report records the core commit the docs were verified against.
