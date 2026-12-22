# shadcn/ui monorepo template

This is a TanStack Start monorepo template with shadcn/ui.

## Google reviews

The homepage and About page use the studio's Google Maps listing and review links without a key. The listing URL and Place ID are in `apps/web/src/data/studio-data.ts`.

The carousel contains eight labelled sample testimonials. Replace them with approved client quotes before removing the sample label. The review button opens Google.

## Deploying to Vercel

The `web` app uses Nitro with the Vercel preset. When Vercel builds with `VERCEL=1`, `apps/web/.vercel/output` is generated automatically with static assets and the SSR function.

1. Import the repository in Vercel and set **Root Directory** to `apps/web`.
2. Vercel picks up `apps/web/vercel.json` (`pnpm install --frozen-lockfile` and `pnpm build`). Leave **Output Directory** unset so Vercel uses the Build Output API at `.vercel/output`.

To check the Vercel build locally:

```bash
$env:VERCEL='1'; pnpm --filter web build
```

Without `VERCEL=1`, `pnpm --filter web build` produces a local Node server in `apps/web/.output`, which you can run with `pnpm --filter web start`.

## Adding components

To add components to your app, run the following command at the root of your `web` app:

```bash
pnpm dlx shadcn@latest add button -c apps/web
```

This will place the ui components in the `packages/ui/src/components` directory.

## Using components

To use the components in your app, import them from the `ui` package.

```tsx
import { Button } from "@workspace/ui/components/button";
```
