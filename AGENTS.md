# AGENTS.md

## Project context

Tokapu makes the APIs of public institutions, mostly endpoints with no official SDK, available through SDKs. A general MCP server built on these SDKs may come later.

This repository holds the TypeScript SDKs only. SDKs in other languages, such as Go, live in other repositories.

## Structure

Monorepo managed with Bun workspaces.

- `packages/core`: behaviour shared by every SDK (response, pagination and error shapes).
- `packages/<sdk>`: one SDK per institution (`bcrp`, `mef`, `sunat`), each with its own `README.md`.
- `tests/<package>`: tests of each package.
- Dependency versions live in the root `package.json` catalog; packages reference them with `catalog:`.
- Only the root has `node_modules`.
- Every package `tsconfig.json` extends `tsconfig.base.json`.

## Commands

Run them from the root, with `bun run <script>` or `make <target>`: `build`, `typecheck`, `test`, `lint`, `format`, `check`.

## Rules

- **Never install libraries or tools** (Playwright included). Tell the user which one you need and why, and wait.
- **GitHub:** whenever the user mentions an issue, a commit or a pull request, use the `github` skill.
- **API research:** when asked to investigate or discover an API, use the `api-discovery` skill.
- Write code and documentation in English.

## TypeScript best practices

- Never use `any`, `unknown` or `never`.
- Validate every check and all external data with `zod`.
- Infer types from zod schemas with `z.infer` instead of writing them twice.
- Keep `strict` mode on; do not silence errors with casts, `!` or `@ts-ignore`.
- Use `import type` for type-only imports.
- Prefer `const`, immutable data and small pure functions.
- Give public functions explicit return types.

## SDK best practices

- Expose a small public API through `src/index.ts`; keep the rest internal.
- Create a configurable client (base URL, timeout, custom `fetch`); avoid global state.
- Name methods after the domain, not the raw endpoint.
- Use the success, pagination and error shapes from `core`, so every SDK behaves the same.
- Define specific, typed errors inside each SDK; never swallow or leave an error unhandled.
- Validate inputs before the request and responses after it.
- Set timeouts and support cancellation with `AbortSignal`.
- Keep dependencies to a minimum.
- Never log or hardcode secrets.
- Document each public method with an example in the package `README.md`.
- Follow semantic versioning.

## Files

Avoid files with hundreds of lines. Split them by responsibility (client, schemas, errors, one file per service).

## Tests

- Use `bun test`, in `tests/<package>/`.
- Do not test everything: cover the most relevant data, services and functions.

## Releases

- Publishing a GitHub Release tagged `<package>@<version>` (for example `bcrp@0.1.0`) publishes that package to npm with Trusted Publishing. Pushes and tags alone do not publish.
- The tag version must match the package's `package.json`. After changing a version, run `bun install` and commit `bun.lock`.
- Release `core` before the SDKs that depend on its new version.
