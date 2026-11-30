# Agent Instructions

- Keep changes focused and preserve the site's existing content and behavior. Do not include unrelated worktree files.
- This is a static Astro site. Follow existing patterns in `src/` and keep content schemas in `src/content.config.ts`.
- After code or configuration changes, run `npx astro check` and `npm run build`. Resolve diagnostics introduced by the change; do not suppress them just to get a passing check.
- When changing dependencies, use npm, update `package-lock.json`, and run `npm audit`.
- There is currently no lint script configured in `package.json`. Do not claim lint validation unless a lint command is added and run.
