# Migration report: `hmr-usage.mdx` and `data-structure-migration.mdx`

Both articles are partly out of date. Most of the HMR article no longer matches Mineral 5.0.0: the parent/child process model was removed and `setHmrDevPort` no longer exists. In the data-structure article, the "resolve" ideas and the cache flow still hold, but its three code examples use APIs that were renamed or changed. Core was checked at commit `1765e699` (2026-12-15).

Sources: `/Users/baptiste.parmantier/Development/mineral/website_old/content/blog/hmr-usage.mdx` and `/Users/baptiste.parmantier/Development/mineral/website_old/content/blog/data-structure-migration.mdx`.

## 0. Dates, frontmatter and the new blog schema

### Git history in website_old

| | data-structure-migration | hmr-usage |
|---|---|---|
| First written | `0eaefa8` 2025-10-12 13:54:58 +0200 "feat: write data structure migration article", at `src/content/blog/data-structure-migration.mdx` | `cf6a6d6` 2025-11-08 00:00:55 +0100 "docs: write hmr article", at `src/content/blog/hmr-usage.mdx` |
| Added at current path `content/blog/` | `a442896` 2025-12-23 07:48:41 +0100 "wip" (168 lines) | `a442896` same commit (170 lines) |

### publishedAt values

| Article | publishedAt | Gap with git |
|---|---|---|
| hmr-usage | `2025-10-07:23:00:00` (line 8) | About a month before the first commit (2025-11-08) |
| data-structure-migration | `2024-01-01:23:00:00` (line 8) | About 21 months before the first commit (2025-10-12). The Dev.to link (line 168) suggests it was first published there. |

- The format has a colon between date and time instead of `T`. It is not ISO 8601.
- Node/V8 still parses it leniently as local time: `new Date("2025-10-07:23:00:00")` gives Tue Oct 07 2025 23:00 GMT+0200. Other parsers may reject it.

### New blog schema

`apps/blog/src/content.config.ts` defines these fields:
- `title`, `description`
- `short_description?`
- `date` (`z.coerce.date()`)
- `tags[]`
- `cover?`
- `status` (`draft` | `published`, default `draft`)
- `author?` (a single string)

Mapping from the old frontmatter:
- `thumbnail` becomes `cover`.
- `publishedAt` becomes `date`.
- `authors: [leadcode_dev]` becomes `author: leadcode_dev`. That id exists in `apps/blog/src/lib/authors.ts`, with the title "Creator of Explainer".
- `permalink` has no matching field. The URL comes from the filename under `src/content/posts/{fr,en}/`.

## 1. hmr-usage.mdx

### Frontmatter (lines 1-9)
- title: "Improve your productivity with HMR"
- description: "HMR is a very popular feature in the Node universe used to reload only the modified business code without refreshing an entire web page."
- permalink: "improve-your-productivity-with-hmr"
- authors: [leadcode_dev]
- thumbnail: `/blog/improve_your_productivity_with_hmr _thumbnail.png` (contains a space)
- publishedAt: `2025-10-07:23:00:00`

### Outline
- Intro (lines 11-16), then `---` (line 18)
- `## From the world of the web` (line 20), then `---` (line 40)
- `## Initial observations` (line 42), then `---` (line 81)
- `## Process` (line 83), then `---` (line 121)
- `## Discord imposes constraints` (line 123), runs to line 170

### Non-standard syntax
- **Line 15-16:** GitHub alert `> [!important]`.
- **Line 50:** `:::code-group labels=[main.dart]`, closed at line 68. Fence ` ```dart ` at line 52. Line 54 has `// [!code ++]`.
- **Line 78-79:** `> [!important]`.
- **Line 95:** `:::code-group labels=[main.dart]`, closed at line 117. Fence ` ```dart ` at line 97. Diff notations: `// [!code --]` (line 98), `// [!code ++]` (lines 100, 105).
- **Lines 132-165:** ` ```mermaid ` `sequenceDiagram`. Line 136 `participant U as User` has inconsistent indentation.
- **Line 169-170:** `> [!warning]`.
- **Lines 18, 40, 81, 121:** `---` horizontal rules.
- **Line 32:** typographic quotes ‘dependency graph’.
- No inline images. The only image is the thumbnail.

### What the new rendering pipeline supports (packages/mdx)

| Feature | Supported? | Where / notes |
|---|---|---|
| ` ```mermaid ` fences | Yes | Mapped to `MermaidBlock`: `packages/mdx/src/remark-code-blocks.ts:6`, auto-imported at `remark-auto-import.ts:16` |
| `[!code ++/--]` notation | Yes | `packages/mdx/src/shiki.ts:46-55` (`transformerNotationDiff`) |
| `:::code-group` | Yes, but with a different label syntax | `remark-directive-handler.ts:25`. Tab titles are read from the code fence meta `[label]` (`extractLabel`, lines ~37-42). The new style is ` ```ts [TypeScript] ` (`apps/blog/src/content/posts/en/mdx-components-deep-dive.mdx:93-95`). |
| `> [!important]`, `[!warning]`, `[!note]` GitHub alerts | No handler found in `packages/mdx/src` | Equivalent is `:::callout{variant="..."}` with variants `info`, `warning`, `danger`, `success`, `note` (`packages/mdx/src/components/callout/callout.astro:15-21`) |

The old `labels=[main.dart]` attribute is not used by the new handler, and I could not confirm whether remark-directive even parses it.

### Links

| Line | Link | Type | New target |
|---|---|---|---|
| 16 | `/docs/api/hmr` | internal | `outillage/default/fr/hmr.mdx` → `/fr/outillage/hmr` |
| 22 | https://github.com/antfu | external | |
| 22 | https://vite.dev | external | |
| 79 | https://pub.dev/packages/hmr | external | |
| 125 | https://discord.com/developers/docs/events/gateway#identifying | external | |
| 170 | `/docs/api/commands` | internal | `guides/default/fr/commandes/slash-commands.mdx` → `/fr/guides/commandes/slash-commands` |

Two notes on these links:
- The blog's `apps/blog/src/plugins/remark-docs-links.ts:3` only rewrites links matching `^/(en|fr)/explainer/` to `PUBLIC_DOCS_URL`. A `/fr/outillage/hmr` link written in a blog post would therefore resolve on the blog's own domain.
- The `docs/api/...` URLs are from the old site. The FR docs use `/fr/<section>/<path>`, as in `outillage/default/fr/hmr.mdx:50` (`/fr/outillage/logger`).

### Code blocks

**Code block 1 (lines 52-66)** uses `ClientBuilder().build()`, `client.events.ready((bot) {...})`, `bot.username`, `client.logger.info` and `await client.init()`.
- **Still true:**
  - `ClientBuilder` is at `core/packages/core/lib/src/domains/client/client_builder.dart:203`, with `build()` at line 294.
  - `events.ready(FutureOr<void> Function(Bot bot))` is at `src/domains/events/event_bucket.dart:23`.
  - `Bot.username` is at `src/api/common/bot/bot.dart:12`.
  - `Client.logger` is at `client.dart:25`.
  - `init()` is at `client.dart:64`.
- **Changed:**
  - The current example also passes `.setIntent(Intent.allNonPrivileged)` (`packages/core/example/main.dart:13`). The intent is probably not mandatory, but I did not verify that.
  - Signature style: the current example is `void main() async`, and CHANGELOG 5.0.0 says `void main(List<String> args)`. `Future<void> main()` is still valid Dart.

**Code block 2 (lines 97-115):** `Future<void> main(_, port)` and `.setHmrDevPort(port)`.
- **Changed (removed).** `core/packages/core/CHANGELOG.md:270-271` says "`ClientBuilder.setHmrDevPort(SendPort?)` removed. Bots no longer receive a `SendPort` from a parent isolate."
- Lines 274-275 say "`main()` signature change… standard `void main(List<String> args)` (no `SendPort? port` second argument)."
- The migration diff is at lines 285-297.
- There are no matches for `setHmrDevPort` in `packages/*/lib`.

### Factual claims

**Still true**
- Line 74: "Dart cannot import dynamically at runtime." Generally true for Dart, but not checked against code.
- Line 79: "HMR can be used in any Dart or Flutter project, package on pub.dev."
  - The package exists (`~/.pub-cache/hosted/pub.dev/hmr-2.1.0`, repository `github.com/LeadcodeDev/hmr`).
  - The README says "command-line Dart applications".
  - `pubspec.yaml` lists only `platforms: linux, macos, windows`. "Flutter" is therefore doubtful: not asserted in hmr 2.1.0.
- Line 125: "Discord limit of 1000 connections per 24 hours." This matches Discord's documented 1000 IDENTIFY per 24h. It is an external fact, not checked in code.

**Changed**
- **Lines 75-76** (must compile to exe/jit/aot/kernel, finished file written to disk), **85-89** (main process recompiles into a new binary and runs it as a child process) and **91-93** (child shares `ReceivePort` with parent; adapt `main`) are all changed:
  - hmr 2.1.0 runs the program "as a child process attached to the Dart VM service, then patches code in place on every save — without restarting the process" (hmr README "Highlights").
  - CHANGELOG 5.0.0 lines 263-266: "Mineral drops its built-in HMR scaffolding and relies on `package:hmr` ^2.0.0 running externally. The two-isolate model (main + development) is gone — bots now execute in a single process and hot reload preserves both the Discord gateway connection and in-memory state."
  - Line 276: `HmrRunningStrategy` deleted.
  - Docs `outillage/default/fr/hmr.mdx:14`: "Le bot tourne dans un seul processus… la connexion à la gateway Discord et l'état en mémoire sont conservés."
  - Exception: a hot restart (entrypoint changed, `R`, or a shape change) kills and relaunches the process and reconnects to Discord (`hmr.mdx:46`).
- **Line 119** ("recompilation into a new binary as soon as a change is detected"): changed for the same reason. It is now a VM-service hot reload.
- **Line 130** ("exclude connection attempts during each restart, keep only one"): the outcome is still mostly true through a different mechanism. The gateway connection survives hot reloads in-process, and `ReadyPacketMessage` replay was removed (CHANGELOG 277-279). A hot restart does reconnect (`hmr.mdx:46`).
- **Mermaid diagram (lines 132-165)**, with "Stops old child process", "Launches new binary", "Shares SendPort", "Relays Discord events": all changed, because the model was removed.
- **Line 167** ("offloading event listening… reduces connections"): changed. There is no longer a parent relaying events.
- **Line 170** (slash commands only updated when the parent process starts): roughly still true, but the wording is obsolete.
  - Global commands are registered on READY: `src/infrastructure/internals/packets/listeners/ready_packet.dart:81` (`registerGlobal`).
  - Guild commands are registered on GUILD_CREATE: `guild_create_packet.dart:83` (`registerServer`), with fingerprint dedupe at `command_interaction_manager.dart:~282`.
  - A hot reload does not replay READY, so commands are only re-sent on process start or hot restart. I did not test this.
  - The "parent process" no longer exists.
  - The docs say a global command "est envoyée une seule fois, à la réception de l'event `READY`" (`guides/default/fr/commandes/slash-commands.mdx:55`).

**Missing from the article but in the current docs**
- `pubspec.yaml` `hmr: entrypoint:` key: `core/packages/core/pubspec.yaml:13-14` and `hmr.mdx:30-38`.
- Running with `dart run hmr` (CHANGELOG 313).
- `FORCE_COLOR` handling under hmr: `logger.dart:90` and `hmr.mdx:50`.

**Historical narrative**
- Lines 20-38 (Vite) describe a third-party tool and need no check.
- Line 22 ("bundler created by Antfu") is cannot-verify, and likely wrong: Vite was created by Evan You. Anthony Fu is a core team member.
- Lines 44-46 are fine.
- Lines 83-170 present the two-process design in the present tense. That is misleading today, because Mineral ≥ 5.0.0 removed it.

## 2. data-structure-migration.mdx

### Frontmatter (lines 1-9)
- title: "Data structure in Mineral"
- description: "The data structure is at the heart of every IT project, playing a decisive role from the earliest design stages."
- permalink: "data-structure-migration"
- authors: [leadcode_dev]
- thumbnail: `/blog/data_structure_thumbnail.png`
- publishedAt: `2024-01-01:23:00:00`

### Outline
- Intro (lines 11-18), then `---` (line 20)
- `## Context` (line 22), then `---` (line 34)
- `## Issues` (line 36)
  - `### Serialisation is costly` (line 50)
  - `### Cache dependency` (line 82), then `---` (line 98)
- `## Solution adopted` (line 100)
  - `### Impact on DX` (line 113)
  - `### Caching` (line 141)
    - `#### Without cache` (line 153)
    - `#### With Cache` (line 157)
- Bold paragraph `**Credits**` (line 164, not a heading)
- Closing note (lines 167-168)

### Non-standard syntax
- **Line 17-18:** `> [!important]`.
- **Line 40:** `:::code-group labels=[main.dart]`, closed at line 48. Fence ` ```dart ` at line 42.
- **Line 70:** `:::code-group labels=[main.dart]`, closed at line 78. Fence ` ```dart ` at line 72.
- **Lines 125-139:** plain ` ```dart ` fence.
- **Line 149:** linked external image. It renders a PNG from `https://mermaid.ink/img/pako:eNqN…?type=png`, wrapped in a link to `https://mermaid.live/edit#pako:…`. It is not a local file.
  - The decoded pako source is a `sequenceDiagram`:
    - Participants: Discord API, CacheProvider (memory, redis…), Datastore, Marshaller, Client.
    - Flow: Client asks Datastore for a channel. If a cache is used, Datastore checks the cache; if the channel is missing, it fetches from the API, puts the normalized channel in the cache and returns it. Without a cache, it fetches from the API and returns.
    - The Marshaller participant is declared but never used.
  - It could become a native ` ```mermaid ` block.
- **Line 167-168:** `> [!note]`.
- `---` rules at lines 20, 34, 98.
- No other images.

### Links

All links are external. There are no internal `/docs/` links.

| Line | Link |
|---|---|
| 26 | https://discord.js.org |
| 149 | mermaid.ink image and mermaid.live editor |
| 165 | https://github.com/Lexedia |
| 165 | https://github.com/abitofevrything |
| 165 | https://github.com/nyxx-discord/nyxx |
| 168 | https://dev.to/mineral-foundation/data-structure-in-mineral-3gfn |

Possible matching docs pages for added cross-links:
- `discord/default/fr/index.mdx` "Cache et `force`" (line 32) → `/fr/discord#cache-et-force`
- `outillage/default/fr/cache.mdx` → `/fr/outillage/cache`
- `discord/default/fr/messages.mdx` → `/fr/discord/messages`

### Code blocks

**Code block 1 (lines 43-45):** `client.events.server.messageCreate((ServerMessage message) {...})`
- **Changed:**
  - The bucket is now `events.guild`: `event_bucket.dart:12` `late final GuildBucket guild;`, plus `private` (line 13). There is no `server` bucket.
  - The type is now `GuildMessage`: `guild_bucket.dart:26` `void messageCreate(FutureOr<void> Function(GuildMessage message) handle)`. There is no `ServerMessage` class in `lib/` (grep is empty).

**Code block 2 (lines 73-75):** `client.events.server.messageCreate((ServerMessage message) { await message.reply(content: 'Hello World'); })`
- **Changed:** same `server` → `guild` and `ServerMessage` → `GuildMessage` changes as above.
- `reply` now takes a `MessageBuilder`: `src/api/common/message.dart:45` `Future<T> reply<T extends Message>(MessageBuilder builder);`. There is no `content:` named parameter. `MessageBuilder.text(String)` exists at `src/api/common/components/builder/message_builder.dart:114`.
- **Already wrong when written:** `await` is used inside a non-`async` closure, which is a compile error.

**Code block 3 (lines 126-138):**
- **Still true:**
  - `message.authorIsBot`: `message.dart:13` and line 100.
  - `resolveChannel()`: `message.dart:36` and line 163. It is now generic `<T extends Channel>` and has no `force` parameter.
  - `resolveMember({bool force = false})`: `message.dart:67` and line 147, returns `Future<Member>`.
  - Record `.wait`: valid Dart 3.
  - `Member.username`: `src/api/guild/member.dart:16`.
  - `Channel.name`: `src/api/common/channel.dart:18`.
- **Changed:** `events.server`/`ServerMessage` (as above) and `reply(content: str)` (now `MessageBuilder`).

### Factual claims

**Still true**
- **Line 119** (`resolveServer()` retrieves the server from a `Channel`):
  - `src/api/guild/channels/guild_channel.dart:31` `Future<Guild> resolveServer({bool force = true})`.
  - Also on `GuildMessage` (`message.dart:78`, `169`), `Role` (`role.dart:160`), `Member` (`member.dart:44`) and others.
  - The domain term is "Guild" in types, but the method name is still `resolveServer`.
- **Line 121** (`resolve` means the model has every piece of information to build the request without extra parameters): consistent. Each `resolve*` uses only stored ids, e.g. `message.dart:169-170` `_datastore.guild.get(guildId!.value, force)`. The only parameter is the optional `force`, which the article does not mention.
- **Lines 102-111** (minimal, atomic structures; models carry ids and resolve on demand):
  - Messages expose `channelId` (`message.dart:17`), not a `channel` object.
  - `message.channel.server` is not available.
- **Lines 84-85 and 111** (no imposed cache):
  - `ClientBuilder` cache is optional: `client_builder.dart:46` `CacheProviderContract? cache`, and `marshaller.cache?` is nullable everywhere.
  - Docs `cache.mdx:14` say: "Sans cache, Mineral interroge l'API REST… à chaque lecture."
  - Caveat: `cache.mdx:16` says some features need a cache (voice events compare old and new state). "Eliminate dependency on a caching solution" is therefore slightly overstated today.
- **Line 145** (cache reduces API requests): consistent with `cache.mdx`.
- **Lines 155** (no cache) and **161-162** (cache hit / miss):
  - Guild: `src/infrastructure/internals/datastore/parts/guild_part.dart:11-28` reads `marshaller.cache?.get(key)`. If not `force` and cached, it serializes and returns; otherwise it calls `Request.json('/guilds/$id')`, then `normalize`, then `serialize`. The cache write happens inside `normalize`: `marshaller/serializers/guild_serializer.dart` `await _marshaller.cache?.put(guildCacheKey, guildPayload)`.
  - Channel: `channel_part.dart:36-57` follows the same pattern.
  - New nuance: `force: true` bypasses the cache (`discord/default/fr/index.mdx:32-34`).
- **Line 149 diagram:** the flow is consistent with the above. Names like `Datastore`, `Marshaller` and `CacheProvider` still exist (`CacheProviderContract`, `MarshallerContract`, `DataStoreContract` in `base_part.dart`).
- **Line 147** ("The current procedure is as follows"): still true.

**Cannot verify**
- Lines 15 and 26 (Discord.js loads all data for a server) and lines 91-94 (Discord.js imposes an in-memory cache): claims about a third-party library, not verifiable from these repos.
- Line 165: credits to Lexedia and Abitofevrything (Nyxx).
- Line 168: Dev.to URL not fetched.

**Historical narrative**
- Lines 15, 26-30 and 52-80 describe the old v3-era design ("we chose…"). This is fine as history.
- The code at lines 43 and 73 uses that era's API (`events.server`, `ServerMessage`) as the "before" example, which is acceptable for illustrating the old design.
- Lines 126-138 present the "new way" of accessing data, but use `events.server`/`ServerMessage`/`reply(content:)`. A reader would take those as current, which is misleading.
- Lines 15 and 26 say nearly the same sentence twice.

## 3. Image files (`website_old/public/blog/`)

| File | Bytes | Format | Spaces in name | Used by |
|---|---|---|---|---|
| `data_structure_thumbnail.png` | 523076 | PNG 1280x720 RGB | no | data-structure-migration line 7 |
| `improve_your_productivity_with_hmr _thumbnail.png` | 525298 | PNG 1280x720 RGB | **yes**, one space before `_thumbnail` | hmr-usage line 7 |

- `data_structure_thumbnail.png` was first added in `0eaefa8` (266314 bytes) and replaced in `cf6a6d6` (523076 bytes).
- The HMR thumbnail was added in `cf6a6d6`.
- `apps/blog/public/` currently holds only `logo.svg` and `favicon.svg`.
- The new blog already has FR and EN posts under `apps/blog/src/content/posts/{fr,en}/`.