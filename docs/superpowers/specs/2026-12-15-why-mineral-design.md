# Landing: replace "Compare" with "Why Mineral" — design

Date: 2026-12-15. Status: approved by the user.

Intent: the Discord.js / Mineral / Nyxx comparison shows near-identical code and does not say what Mineral brings. Replace it with a section on the arguments the landing does not cover yet, the ones that matter when a bot goes to production.

Approach (user picked direction 3, scoped to avoid duplicating Features, Slash commands, Providers and Tooling): a 2x2 grid, eyebrow "Why Mineral" / "Pourquoi Mineral", heading "Built to last, not just to start." / "Pensé pour durer, pas seulement pour démarrer." Cells, each with a numbered mono label, a title, one sentence, a 5-8 line code sample from tools/snippets (dart analyze clean) and a link to the docs page in the visitor's locale:
1. Testable without Discord (mineral_test) -> docs Tooling/Testing.
2. Cache your way (memory, Redis or none; force: true) -> docs Tooling/Cache.
3. Data on demand (small models, resolve* methods) -> docs Discord overview.
4. Production-ready (single process, clean shutdown, 12 MB Docker image, Kubernetes) -> docs Deployment.

Place: where Compare is, after Getting started. Look: landing grid vocabulary (border rules, mono labels, CodeBlock). FR + EN copy. Remove Compare code, i18n keys and the Discord.js/Nyxx snippets if unused elsewhere.

Every claim checked against ../core and the docs pages; no invented numbers (the 12 MB comes from the measured image in docs/deploiement).

Deviations at implementation:
- Cell 3 links to Guides/Events/Server or private instead of the Discord overview: that page documents resolveMember() and resolveServer(), the overview does not.
- Cell 4 does not mention clean shutdown: Mineral does not listen to process signals, the user calls client.dispose() on SIGTERM (docs deploiement/production).
- The Discord.js and Nyxx snippets stay: the docs page decouvrir/pourquoi-mineral still uses them.
