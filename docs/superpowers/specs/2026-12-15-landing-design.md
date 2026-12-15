# Mineral landing page — design

Date: 2026-12-15
Status: validated mock-up, ready for planning
Reference mock-up: `docs/superpowers/specs/assets/2026-12-15-landing-mockup.html` (open it in a browser; it is the source of truth for look and behaviour)

## Intent

Mineral (`../core`, Dart framework for Discord bots, v5.1.0) has no landing page. The `apps/website` app is still the untouched "Explainer v2" template. The landing must make a Discord bot developer understand in a few seconds what Mineral is, how little code a bot needs, and why its structure scales, then send them to the docs.

Visual family: the author's other sites (baptistep.dev, ferriskey.rs, ferrislabs.fr, ferristrace.dev): framed column, hairline cells, square grid, one accent, mono labels, pixel-art signature.

## Goals

- Replace the Explainer landing in `apps/website` with the Mineral landing shown in the mock-up.
- English and French, using the app's existing i18n mechanism.
- Light, dark and system themes.
- Every code sample and every product claim matches `../core` as it is today.

## Non-goals

- Documentation content (separate project, comes next).
- Blog changes.
- New logo work: use the provided `logo.svg` and the three crystal renders.

## Anti-goals

- No invented numbers presented as facts: no benchmarks, no timings, no star or member counts.
- No generic "AI template" look: no gradients, glows, rounded-everything cards, emoji section markers.
- No claim about Discord.js or Nyxx that we have not checked.

## Approaches considered

1. **Rebuild the sections in `apps/website` (chosen).** Keep Astro, Tailwind 4, the existing i18n, navbar/footer wiring and deploy; replace the six Explainer sections with Mineral sections. Bespoke result, shared theme with docs and blog.
2. Keep the template sections and only change copy and colours. Fast, but stays generic; rejected.
3. New standalone app. Loses shared i18n, cross-app links and deploy; rejected.

## Styling rule (user's decision)

Tailwind CSS and shadcn components only. No hand-written CSS rules; the only CSS is Tailwind configuration (`@theme` tokens, keyframes declared in `@theme`) in `packages/ui/src/styles/globals.css`. The mock-up's raw CSS is a visual reference, not code to port.

## Design tokens (from the mock-up)

- Fonts: Space Grotesk (text, headings), JetBrains Mono (labels, code, data).
- Light: `--bg #FBFCFC`, `--cell #FFFFFF`, `--soft #F3F6F7`, `--fg #111518`, `--muted #667178`, `--line #E3E8EA`, `--accent #0474A7`.
- Dark: `--bg #0C0F11`, `--cell #111518`, `--soft #161B1E`, `--fg #ECF0F2`, `--muted #8B979E`, `--line #232A2E`, `--accent #1EA2C2`, `--accent-text #5ED8F0`.
- Deep block: `--deep #0A2B3D` (light) / `#0A2533` (dark).
- Code blocks: GitHub Light palette in light theme, Catppuccin Frappé in dark theme.
- Terminal blocks: dark in both themes (`--term-bg #262B35`, dark `#1A1E25`), colours taken from the real `hmr` output.
- Radius: page grid and cells are square; boxed elements (inputs, pickers, terminals, buttons, badges) get 5px, tags 3px.
- Layout: 1160px framed column, hairline vertical borders, sticky nav made of bordered cells with a solid accent "Get started" cell.

## Page structure (top to bottom)

1. **Nav**: logo, Docs, Guide, Blog, Changelog · GitHub, EN/FR switch, theme menu (Light / Dark / System, remembered per visitor), "Get started".
2. **Hero**: "Open source" badge (Mineral 5.1), headline "Discord bots / written in Dart." with an inline pixel gem, lead sentence, Get started + View on GitHub, `dart pub add mineral` with Copy.
3. **Strata band**: canvas pixel art; crystal clusters (varied heights/widths) growing out of rock, small crystal veins inside the rock, twinkling highlights. Deterministic seed.
4. **Pillars**: 01 Events, 02 Commands, 03 Components, 04 Cache.
5. **Features**: three cards on thirds: Slash commands (animated command picker), Components (customId → handler table), Events (streaming event log, no durations).
6. **Getting started**: deep block with crystal render (5/12) + three steps (Install / Write a command / Start the bot). Step text/code split aligned with the Features thirds.
7. **Compare**: Discord.js · Mineral (centre, accent border, Functional/Class toggle, no height jump) · Nyxx, then rows Guild vs DM / Slash commands / Cache.
8. **Slash commands**: Class × Functional and In code × YAML file selectors (4 code variants, animated height); Discord channel simulation with EN/FR client language and "What your handler receives".
9. **Under the hood**: one click followed step by step (no timings): MINERAL steps vs the single YOU step, with the button/reply mock and the handler code.
10. **Rest**: visual pause: three crystal renders and "Less wiring. More bot."
11. **Providers**: before/after diagram (9 mixed `client.register` lines vs 3 `registerProvider` + grouped boxes), colour per feature, then What it is / What you gain / What changes.
12. **Tooling**: tabs Logger (default) / HMR / Env / Global states / Placeholders; Placeholders uses a 3-step stepper (Store .env → Load BotEnv → Use in OnMemberJoin) with the value traced to the rendered Discord message.
13. **Open source**: GitHub, Discord, pub.dev links.
14. **Final CTA** and footer ("Cut in Dart").

## Behaviour rules

- All animations stop or show their final state under `prefers-reduced-motion`.
- Panels with switchable content either keep a fixed height (Compare) or animate height (Slash commands, Tooling); never leave large empty areas.
- Copy uses the core's real API names; see "Facts checked" below.

## Facts checked against `../core`

`client.register`, `client.events.guild.messageCreate`, `GuildMessageCreateEvent`, `CommandDeclaration` / `CommandDefinition`, `client.commands.declare/define`, `CommandDefinitionBuilder.using/setHandler`, YAML schema (`_default`, `choice.string`, `choices[name,value]`), `Translation` + `Lang.fr`, `Option.user`, `ChoiceOption.string`, `Choice`, `options.require<T>`, `Provider` + `ready()/dispose()` order (`kernel.dart`), `registerProvider`, `GlobalState` + `with State` + `state.read<T>()`, `with Logger`, `LOG_LEVEL` levels, `.env` / `.env.<DART_ENV>` loading (env_guard), `Placeholder`, `EnvPlaceholder` (allowlist, TOKEN excluded), `resolveSystemChannel`, `hmr` output format.

Not verified (must be checked or softened before shipping): Discord.js and Nyxx rows were written from memory (Nyxx `onMessageCreate` checked in its docs); none of the Dart snippets were compiled; untyped `ctx` in handlers; `env.defineOf(BotEnv.new)` ordering relative to `ClientBuilder`.

Core bug spotted: `command_definition_builder.dart:134` tests `'string'` twice, so `type: boolean` in YAML never maps to `Option.boolean`.

## Illustrative content (not facts)

PostgreSQL/Ticket API are gone; remaining invented items: channel IDs, `BotEnv`/`SUPPORT_CHANNEL_ID`/`RULES_CHANNEL_ID`, chat messages, member names (John Doe, ada_l, linus), trace log lines, `128`.

## Decisions taken after the builder check (author's calls, open to correction)

- **Logo**: the Mineral logo is the user-provided `logo.svg` (same paths as the mock-up's `<symbol id="logo">`). It replaces `apps/website/public/logo.svg` and `favicon.svg` (and the same files in docs and blog, so the three apps share the brand).
- **Theme mechanism**: keep the existing shared cookie + `.dark` class from `packages/ui` so the choice follows the visitor across website, docs and blog; extend it with a "system" value. The mock-up's `localStorage` key is not used.
- **Where the design lives**: colour tokens and fonts go into `packages/ui` (docs and blog are meant to adopt the Mineral palette); the landing-specific nav, sections and islands stay in `apps/website`. Docs and blog must be checked for visual regressions after the token change.
- **Links**: Docs and Blog use the existing cross-app links (`app-links.ts`, `PUBLIC_*_URL`). Guide → docs getting-started page; Changelog → `https://github.com/mineral-dart/core/blob/main/packages/core/CHANGELOG.md`; GitHub → `https://github.com/mineral-dart/core`; Discord → `https://discord.gg/fH9UQDMZSn`; pub.dev → `https://pub.dev/packages/mineral`. Until the Mineral docs exist, docs links point at the docs app root.
- **YAML examples** avoid `type: boolean` because of the core bug above.
- **Unverified facts (user's decision)**: the implementation plan includes a verification step before launch. Every Dart snippet shown on the page is compiled against `../core` (scratch project depending on the local packages, `dart analyze` clean); the Discord.js and Nyxx rows are checked against their official docs. Anything that fails is corrected before the page ships.

## Left to the builder

- Split the page into Astro components and React islands (only the interactive parts need JS).
- Move strings into `apps/website/src/i18n/ui.ts` (EN + FR; the mock-up's FR dictionary is the starting point).
- Asset pipeline for `logo.svg` and the three crystal renders (`assets/c1..c3.webp`).
- Thumbnail integration config (`astro.config.ts`) and page metadata: replace "Explainer".
- Remove the Explainer-only components once unused.
