# AGENTS.md

For the GitHub code reviewer and other agents. The rules live in `CLAUDE.md` and
`.claude/skills/project-conventions/SKILL.md`; read them first. This file says what
a review looks for.

EduFurther's marketing site: four static Next.js pages for students, mentors and
partners. Sign-up and every product screen live in edufurther-app.

## Review guidelines

Report a bug by what the visitor sees go wrong: the input or state, then the wrong
output. Cite `file:line` and propose one fix. If unsure, say so.

### Severity

- **P0, critical: must fix.** Leaks a secret or personal data, or loses a visitor's
  submitted request.
- **P1, major: must fix.** Breaks a page, link, form or published contract, or sends
  analytics or sets a non-essential cookie before consent.
- **P2, minor: fix if cheap.** A real defect with a narrow trigger.

### Treat as P1

- A number, rating or claim typed by hand where a live value exists, or shown when
  its read failed.
- A mentor's photo beside a school or fact that is not theirs. A reviewer's surname.
- A price for paid sessions.
- A failed read that shows as empty or as zero instead of hiding the section.
- A form that loses typed text on failure, or can be sent twice.
- `headers()` or `cookies()` read in a layout or page, which makes it dynamic.
- A `NEXT_PUBLIC_` variable holding anything secret, or an env read outside
  `src/lib/config/env.ts`.
- An animation that ignores reduced motion, cannot be paused past five seconds, or
  keeps running off screen.
- An interactive element with no name, a dialog that does not trap focus or close on
  Escape, or a link to `#`.
- A second component, helper, constant or token for something that already exists.

### How to write the review

Start with the defect. One finding per comment, at most three sentences. No praise,
no summary. If there are no findings, say nothing.
