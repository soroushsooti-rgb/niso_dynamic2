# Niso Dynamic Redesign: Instructions

Rebuild the Niso Dynamic corporate website: modern, premium, fast, accessible, SEO-safe. The new design is in `redesign/`; the existing pages, content and facts are in `legacy/`. Correctness over speed.

## 1. Settled decisions (do not re-ask)

- English only (`lang="en"`), no i18n or RTL.
- Nuxt + Vue 3 + TypeScript (`<script setup>`). Pinia only if needed. Use Tailwind if `redesign/` uses it or has plain CSS that converts without visual change; if it relies on another CSS framework, propose options at Phase 2.
- Frappe runs locally. Production hosting is undecided. All environment values go in runtime config / `.env`; no hardcoded URLs.
- SSR is on (`ssr: true`), running on a Node server. Frappe calls that need secrets go through Nuxt `server/` routes.

## 2. Folders and sources

- `frontend/` Nuxt code, `redesign/` HTML prototype (read-only), `legacy/` original site (read-only), `backend/` Frappe, `docs/` notes. The real filesystem wins over this list.
- Never create a second Nuxt app. Never copy legacy code; port content and assets deliberately.
- `redesign/` is the approved design: layout, styling, components and motion follow it. Convert its HTML to Nuxt pages, layouts and Vue components; do not redesign it. Fix accessibility, SEO and performance problems without changing the look, and report them.
- `legacy/` is the source of pages, content and facts. Placeholder or invented text in `redesign/` is not content: use the legacy text, or ask.
- Every legacy page must end up in the new site. A page missing from `redesign/` is built in the same design, never dropped.
- Never open the live site or fill gaps from memory. Record gaps as **MISSING IN LEGACY** and continue; stop only if `legacy/` or `redesign/` is missing or has no pages.

## 3. Token economy

- Do not open `node_modules`, `.nuxt`, `.output`, lockfiles (except to check versions), `*.min.*` or third-party libraries.
- For images and fonts, list path, size and dimensions; view an image only when needed.
- Search first, then read only the relevant part. Do not re-read unchanged files in the same session.
- Trim long command output to errors and the summary.
- Do not use subagents unless I ask.
- Keep replies short; do not restate these rules or paste whole files.

## 4. Approvals

- **Decide yourself:** small reversible choices with no business, schema, cost or security impact.
- **Propose options and a recommendation first:** Nuxt major version, significant dependency, auth, URL strategy, CSS framework, caching rules, a new `/services` overview page.
- **Explicit approval required:** any DocType create/change/delete/migrate, deleting important files or records, production database or irreversible infrastructure changes, unverified business content.
- A DocType proposal states: reason, name, fields, relationships, permissions, effect on data, migration and rollback.
- Pre-approved when needed: `@nuxt/image`, `@nuxt/fonts`, `@nuxtjs/sitemap`, `@nuxtjs/robots`, `nuxt-schema-org`, `@vueuse/core`, Vitest, Playwright, Lighthouse CI.
- Keep an existing Nuxt major version; otherwise recommend Nuxt 4 and wait for approval before initializing.

## 5. Phases

Run phases in order. Commit each step automatically (section 9) and continue without waiting; stop only for the approvals below, the approvals in section 4, or a real blocker.

| #   | Work                                                                                                                                                       | After it     |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| 0   | Structure, versions, how to reach Frappe, risks. Change nothing except the status file                                                                     | continue     |
| 1   | Legacy audit (once): a page map (legacy page → redesign file → Nuxt route) with missing pages and sections, plus content, assets, forms, SEO, broken items | **approval** |
| 2   | Architecture, API contract, redirects, backend needs, DocTypes                                                                                             | **approval** |
| 3   | Nuxt setup; design tokens, layout, navigation, footer and shared components extracted from `redesign/`                                                     | continue     |
| 4   | Homepage converted from `redesign/`                                                                                                                        | **approval** |
| 5   | API client, contact form, then about, services, portfolio, contact, legal, then any other page in the map                                                  | continue     |
| 6   | Full testing, production readiness, final report                                                                                                           | report       |

**Model per task**

| Task                                                                                                      | Model  |
| --------------------------------------------------------------------------------------------------------- | ------ |
| Phase 2 architecture and DocTypes; security or permission review; a bug still unsolved after two attempts | Opus   |
| Phases 0, 1, 3, 4, 5, 6 (audit, conversion, pages, integration, testing)                                  | Sonnet |
| Small mechanical work: typo fixes, renames, status file, commit messages                                  | Haiku  |

- Before each phase, and before any task that needs another model, say which model it needs and why, in one line.
- You cannot rely on switching models yourself. If the current model differs from an Opus or Sonnet row, ask me to run `/model <name>` and wait. For Haiku-sized work, continue on the current model.
- If that model is not available to me, say so once and continue with the current one.

## 6. Audit facts to verify in `/legacy`

Expected redirects (301, including case variants). Add any other pages you find.

| Legacy                          | New                                 |
| ------------------------------- | ----------------------------------- |
| `/index.html`                   | `/`                                 |
| `/about-niso-dynamic.html`      | `/about`                            |
| `/portfolio.html`               | `/portfolio`                        |
| `/Enterprise-Services.html`     | `/services/enterprise`              |
| `/artificial-intelligence.html` | `/services/artificial-intelligence` |
| `/Design-Brand-Strategy.html`   | `/services/design-brand-strategy`   |
| `/Development.html`             | `/services/development`             |
| `/contact-us.html`              | `/contact`                          |
| `/terms-of-use.html`            | `/terms-of-use`                     |
| `/privacy-policy.html`          | `/privacy-policy`                   |

Homepage content noted earlier: "Execute your Ideas"; "We are here to build your next great idea"; services (Design & Brand Strategy, Development, Infrastructure, Quality Assurance, AI and Data mining, Optimize and upgrade); tech stack (AWS, Python, Flutter, Docker, Jenkins, Adobe, Atlassian, Blender); clients (Arian, Ario, Gitareto, Ashil, Fitcrete, FITEON); CTA; footer with Instagram, Facebook, LinkedIn, email.

Report, do not silently fix:

- Footer shows `support@nisodynamic.com` but `mailto:` is `www.contact@nisodynamic.com`: ask which is right.
- "award-winning" is undocumented: ask before keeping it.
- `og:title` is "Execute your Ideas" and keywords are empty.
- Fix "Portgolio" and other obvious typos, and list each fix. Make the copyright year dynamic.

Never invent clients, testimonials, numbers, awards, addresses, people or projects. Keep legal text as is and flag outdated parts.

## 7. Build rules

**Backend**

- Inspect versions, apps, DocTypes, endpoints and permissions before use. Never assume or invent them, and never bypass permissions.
- Contact form: reuse a suitable existing DocType; minimal guest access; server-side validation, honeypot and rate limiting; privacy note; show success only after Frappe confirms.
- Portfolio and services content lives in typed files in `frontend/content/`; moving it to Frappe needs approval.
- One typed API client with timeouts and normalized errors. Secrets stay server-side. Fixtures must be clearly marked and removed before production.

**Converting `redesign/`**

- Split each HTML file into a page plus shared layout and components; never paste a whole page into one `.vue` file or inject it with `v-html`.
- Replace jQuery and direct DOM scripts with Vue logic. Keep a third-party library only if needed, and make it SSR-safe (client-only where required).
- Turn `.html` links into Nuxt routes. Bring needed assets and fonts into `frontend/`; replace CDN links with local files or packages.
- Compare each converted page with its prototype at mobile and desktop widths.

**Pages**

- Home answers: who Niso is, what problems it solves, what it offers, why trust it, which projects prove it, how to start.
- Service pages: intro, business value, capabilities, technologies, visuals, process, related verified projects, contact CTA.
- Portfolio entries: name, client, industry, description, images, technologies, external link, details. Leave out what legacy does not provide.
- Contact form: clear validation, error and loading states.

**Design and quality**

- Colors, fonts and layout come from `redesign/`; logos and project images come from `legacy/`. Report conflicts.
- Respect `prefers-reduced-motion`.
- SEO: server-rendered content, one `h1` per page, semantic headings, real links (`NuxtLink`), alt text, clean URLs, 301s.
- Mobile-first, WCAG 2.2 AA.
- Per page: title, description, canonical, Open Graph/Twitter. Site: sitemap, robots, Schema.org with verified facts only.
- Targets: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1.
- No unsanitized `v-html`, no tokens in localStorage, no internal errors shown to users.

## 8. Testing and cache

- Each phase with code: type check and build. Unit/e2e tests where logic changed. Lighthouse and full e2e in Phase 6. Check responsive layout when finishing a page.
- Never claim a check passed unless it ran.
- Before reporting a stale or "no effect" bug, run `npx nuxi cleanup` and restart.
- Say why before `bench clear-cache` or `clear-website-cache`. Never run `bench migrate` or `restart` without approval.
- Do not cache Frappe responses without an approved invalidation method.

## 9. Git, status and docs

- Commit yourself after every step (one audit part, one component group, one page, one integration). Do not ask first or wait for "continue".
- Before committing: run the relevant checks, update the status file, and review `git status` and the diff. Commit only a working state.
- Stage only the files of that step, by name. Never commit `.env`, secrets, `node_modules` or build output.
- Message format: `feat|fix|docs|refactor|chore|test: short message`.
- Never push, merge, rebase, reset, stash, amend, switch branches or rewrite history. If there is no Git repository, ask before `git init`.
- If I have uncommitted changes in files you need, stop and ask.
- `docs/PROJECT_STATUS.md` (max 30 lines, rewrite it, do not append history): phase, done, next, pending approvals, blockers.
- New session: read this file and the status file, run `git status` and `git log -5`, say where we are, then continue. Open other docs only when the task needs them. If the status file uses old phase numbers, map it to section 5 and do not redo finished work.
- Other docs only when useful: `DECISIONS.md`, `LEGACY_AUDIT.md`, `ARCHITECTURE.md` (includes API and routes).
- Before the final report, check every row of the page map: page exists, returns 200, legacy URL redirects, content is present.
- Root `develepoy.md` (from Phase 3, final in Phase 6): setup, env variables with safe examples, build/start, deploy, rollback, verification, cache layers and purge.

## 10. Message when you stop (then wait)

```text
DONE: <phase / pages>
Checks: <what ran and the result; what was not verified>
Need from you: <questions or "nothing">
Commits: <hashes and messages since the last stop>
```

## 11. Start

If the status file exists, follow section 9. Otherwise do Phase 0 only.
