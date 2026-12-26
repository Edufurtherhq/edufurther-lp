# EduFurther landing page

Router for agents working in this repo. Keep it short: it loads on every turn. Depth belongs in a skill.

The new EduFurther marketing site: a rebuild for Vercel, not a copy of the Framer page.
Rules follow the edufurther-app frontend standards (owner, 2026-12-25).

## Two tiers
- Generic standards: every skill in .claude/skills except project-conventions. Copied from
  C:/pythonwork/_standards/frontend-standards. Do not edit them here.
- This project: this file and the project-conventions skill. Where they differ from a generic skill,
  they win.

## Start here
| Situation | Skill |
|---|---|
| Any non-trivial change | build-workflow, with the gate in rule 4 below |
| How this project does it, PRs, Vercel, SEO | project-conventions |
| Before designing any screen | ux-patterns |
| Where a file goes | project-structure |
| Writing or styling a component | component-standards |
| Anything interactive or laid out | accessibility |
| A view that fetches | ui-states |
| A dependency, image, font or animation | performance |
| Raw HTML, storage, URLs, env vars, third-party scripts, PII | security-checker |
| Tests, Storybook, e2e | frontend-testing |
| Porting from a design source | design-sync |
| Before saying a page looks right | page-review |
| A consequential choice | adr |

## Non-negotiables
1. Build bottom-up from accessible atoms. Each level renders in isolation before the next uses it.
2. Pages fetch; components take props.
3. Imports never point upward: atom, molecule, organism, template, page.
4. A written confidence check, checklist and Definition of Done come before code. Post them, then
   proceed if confidence is high. Ask only when it is not, or the call is the owner's (rule 17). This
   replaces the approval gate in build-workflow (owner, 2026-12-25).
5. UX is grounded in a cited pattern, looked up before the checklist.
6. Every view that fetches ships loading, empty, error and content. Error is checked before empty.
7. Accessibility is built into the atom, not audited later.
8. Tokens only, no raw hex in components. Each colour is defined once.
9. Drive the page in a real browser and open the screenshots before calling it done.
10. Never lower a coverage, lint or performance threshold to go green. If one is wrong, say so and ask.
11. Reviews, debugging and audits report findings only, until the fix is approved.
12. Conventional Commits. No Claude attribution or Co-Authored-By lines.
13. No file over 1000 lines of code; split past 900. Comments say why, briefly.
14. DRY: one component, helper, constant or token per concept. Search the whole pattern before building.
    A second implementation is a defect: migrate every copy in the same PR, never a follow-up.
15. Every question to the owner goes through the question box, recommended option first, with how each
    option scores on the four principles. Never end a reply with a question in prose.
16. More than two PRs: plan in the build's own tab of the EduFurther builds Claude Doc before any code.
    An undesigned screen gets a design exploration first.
17. Decide by the four build principles: build for now, build to scale, build securely, build to fit or
    meet industry standard. Never trade quality for speed. The right shape beats the smaller diff.
    Decide blockers yourself and record why. Hold for the owner only: money or billing, legal or consent,
    anything irreversible or customer-facing in production, secrets or access, or a product direction
    with no recorded answer.

Committing, pushing, opening PRs, merging once CI and both reviews pass, and deploying to staging are
approved in this repo (owner, 2026-12-26). The production domain switch still needs the owner's word.
Approvals given in other EduFurther repos do not carry over.
