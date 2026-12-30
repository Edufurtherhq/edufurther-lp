# 0001: Static pages with an inline-script CSP

- Status: accepted
- Date: 2026-12-26

## Context

Next.js writes inline scripts into every page. A strict Content Security Policy
allows them by nonce, which must be new on each request, so every page would be
rendered per visit instead of served from the CDN.

## Options

1. Nonce: strictest, but every page becomes dynamic: slower, and billed per visit.
2. Hashes for each inline script: strict and static, but Next's support is experimental.
3. Allow inline scripts from our own pages; lock down everything else.

## Decision

Option 3. The site renders no visitor-supplied HTML, so there is no route for an
injected script. Script files load only from our own origin; frames, plugins and
outside form targets are refused.

## Consequences

- The policy does not stop an injected inline script. Any future feature that renders
  outside HTML must revisit this first.
- Move to option 2 when Next marks it stable.
