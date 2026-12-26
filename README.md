# EduFurther landing page

The marketing site for [EduFurther](https://edufurther.org). Next.js, static pages.

```sh
pnpm install
cp .env.example .env.local
pnpm dev            # http://localhost:3000
pnpm storybook      # http://localhost:6006
```

Checks: `pnpm typecheck`, `pnpm lint`, `pnpm test:coverage`, `pnpm check:tokens`,
`pnpm check:boundaries`, `pnpm check:copy`, `pnpm check:icons`. After a build:
`pnpm start`, then `pnpm review:page /`.

- Colours, type and spacing come from edufurther-app at the commit in `tokens.lock.json`.
  Never edit them here: `pnpm tokens:sync <commit>`.
- After adding an icon name, run `pnpm icons:pull` and commit the font.
- Pull requests go to `development` (staging). `main` is production.
