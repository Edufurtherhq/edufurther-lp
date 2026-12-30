---
name: project-conventions
description: How the EduFurther landing page repo does things - settled decisions, brand source, DRY search, verification tiers, copy rules, PR flow and template, and the Vercel, Next.js, SEO, consent and cost rules. Use before planning, building, reviewing or opening a PR in this repo, or when configuring Next.js or Vercel.
---

# Project conventions

What is true only here. The non-negotiables live in CLAUDE.md and generic detail lives in the other
skills; neither is repeated here.

## Settled decisions
| Decision | Source |
|---|---|
| A rebuild, not a copy of the Framer page. Framer stays live and unchanged until the switch. | Owner, 2026-12-25 |
| Colours, type and logo come from the edufurther-app design tokens. Primary blue is #0064ff, not the old Framer blue #105192. | Owner, 2026-12-25 |
| Proceed when confidence is high, instead of the approval gate in build-workflow. | Owner, 2026-12-25 |
| Frontend standards are the single source. Backend standards only fill gaps. | Owner, 2026-12-25 |
| PRD 36 is the brief: https://claude.ai/artifact/KrWutMFyS1LdPF6a8o4DrU | Owner, 2026-12-26 |
| Heavy motion stays: this is a marketing page. Build it to run smoothly, pause off screen and respect reduced motion. Do not cut it. | Owner, 2026-12-26 |
| The Mentees intro runs 4 to 5 seconds, not the drawn 9. An accepted exception. | Owner, 2026-12-26 |
| Real mentors and mentees named in the product mock-ups stay as drawn. | Owner, 2026-12-26 |
| Backend and app PRs (B1 to B5, A1) are built by those repos' own sessions. | Owner, 2026-12-26 |
| A nominee who has not been asked yet gets one personal invite from the team, naming the nominator, with no marketing. Rows are deleted after 90 days. | Owner, 2026-12-26 |
| The GitHub repo is public. Merging when CI and both reviews pass, and a Vercel staging project hidden from search, need no further word. The domain switch does. | Owner, 2026-12-26 |
| Analytics count anonymously before an answer and after a decline, as the app does: no cookies, no storage, no identify, no replay. Accept turns on the rest. This replaces PRD 36's rule of nothing before a yes. | Owner, 2026-12-26 |

## Not decided yet
- The switch date of edufurther.org from Framer.

## Who to ask
- Any fact about the app: the edufurther-app frontend session.
- Backend endpoints: the backend session, before building against one.

## Planning
- Builds doc: https://claude.ai/artifact/6NUzF6mPKHJGfCpTRgSw1Q
- Read its Overview tab first. Do not start a second tab for a build that has one.
- Every PR has a row in the "PR tracker (landing)" sub-tab: add it when the PR opens (In review), update it
  when it merges and reaches staging. Refresh our Overview row, and tick the plan's checklist, when a build
  step is done. The backend session keeps its own B1 to B5 tab (owner, 2026-12-27).

## Design and brand
- Import the app's tokens rather than redefining them.
- Values come from the design file's markup. Aim for at least 98% fidelity, and fix small copy or
  typography slips in the PR.

## Copy
- Use the edufurther-ux-writer skill. Plain everyday words, correct plurals, no em dashes, no gendered
  pronouns, never "study abroad".
- Check every claim about the platform against what the app actually does.
- Public claims, prices, testimonials and names of real people are the owner's call.
- Links into the product point to app.edufurther.org.

## DRY search
- Search for the row, section or card around the atom, the behaviour (validation, analytics events,
  timeouts, focus), helpers, domain mappings, copy strings, tokens and test fixtures.
- Nav links, CTA URLs, breakpoints and repeated copy each have one source.
- Three hand-built copies of anything is a missing shared piece.
- Before each push, run a dedicated DRY review agent over the diff.
- Every brief to a sub-agent carries a REUSE: section with real paths from the search, and a
  PRINCIPLES: line.

## Verification depth
| Tier | Applies to | Needs |
|---|---|---|
| 1 | Irreversible, real data, auth | Tests watched failing first, mutation tests, review agents |
| 2 | Normal feature | Tests, full gate, mutation tests on new guards |
| 3 | Renames, docs | Gate only |

Every tier gets a checklist and a Definition of Done. Watch each new test fail for the right reason, and
assert the positive case too.

## PR flow
- Branch from development and open the PR against it (staging). A development to main PR, merged with a
  merge commit, is the production release. Never push to either. One git worktree per parallel agent.
- Two reviews on every code PR: a local /code-review at medium, plus /security-review when input, auth or
  personal data is touched; then the GitHub code reviewer until it has no findings.
- Merge only with CI green on the head SHA, both reviews resolved and the Definition of Done met.
- Keep a PR under about 3,000 changed lines. Split it rather than raising the limit.
- Run prettier on touched files only.
- One push per review round: Vercel allows 100 deployments a day per project.
- Deferred work becomes a GitHub issue only if it is critical or impossible now. Otherwise fix it in place.

PR template sections: What; Reused (paths found, and why anything new is needed); Build principles (one
line each, naming the standard followed); Decisions (options weighed and why); Verification.

## Next.js on Vercel
- Read the version-matched docs in node_modules/next/dist/docs before writing Next.js code.
- Static by default, with ISR (revalidate) for CMS content. Never read headers() or cookies() in the root
  layout: it makes every page dynamic and every hit billed.
- Default Node.js runtime. Do not set the Edge runtime. Nothing fetches in middleware.
- Budget: Vercel Pro at its $20 base, and Vercel plus Supabase under $50 a month.
- Images: next/image with fixed widths and sizes, short deviceSizes and imageSizes lists, a 31-day
  minimumCacheTTL, and no wildcard remotePatterns. Remote hosts come from env. Logos are pre-sized PNG or
  SVG, unoptimised, through one logo component.
- Fonts: self-hosted through next/font.
- CI budgets: LCP under 2.5 s, CLS under 0.1. Lazy-load below the fold. No third-party scripts in the
  first load.
- Deploys: an ignored-build step skips docs-only, test-only and .claude-only changes. Turn on Skew
  Protection once on Pro. Bot Protection and Spend Management are the owner's dashboard settings.

## SEO
- Every page sends a noindex header unless SITE_INDEXABLE=true, set only on the production project.
  robots.txt stays open: a crawler that may not fetch a page never sees its noindex.
- Sitemap, metadata and canonical URL per page, and OG images that are static or generated once.

## Security and consent
- Headers in next.config: CSP, frame-ancestors, HSTS, Referrer-Policy.
- Before a yes, analytics run cookieless only (PostHog cookieless_mode on_reject, opted out by
  default). Cookies, storage, identify and replay need Accept. New tracking or cookies are the
  owner's call.
- Env vars are managed with vercel env and read through one module. NEXT_PUBLIC_ is only for values safe
  in the browser. Never commit .env.

## CI gates
.github/workflows/ci.yml runs them all; verify is the required check. The scripts in scripts/ are copies
of edufurther-app's. In Git Bash, run review-page with MSYS_NO_PATHCONV=1 or the route is rewritten.
Add every new route to the page-review job.
