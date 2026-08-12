# notch-911.aritra360.com

Marketing site for [notch-911](https://github.com/ARITRA69/notch-911) — the
macOS app that answers Claude Code and Codex prompts from the MacBook notch.
One static landing page: Next.js 16, Tailwind CSS 4, no CMS, no backend.

Live at [notch-911.aritra360.com](https://notch-911.aritra360.com).

## Develop

```sh
bun install
bun dev          # http://localhost:3000
```

## Build

```sh
bun run build    # production build
bun start        # serve it locally
bun run lint
```

## Analytics

- **Vercel Analytics** is wired in `src/app/layout.tsx` and activates on its
  own once the site runs on Vercel.
- **Microsoft Clarity** loads only when `NEXT_PUBLIC_CLARITY_PROJECT_ID` is
  set (see `.env.example`). Set it in Vercel → Project → Settings →
  Environment Variables; no code change needed.

## Deploy

The site deploys as a standard Next.js app on Vercel:

```sh
vercel --prod
```

or connect the GitHub repo in the Vercel dashboard and push to `main`. Point
the `notch-911.aritra360.com` subdomain at Vercel under Project → Settings →
Domains.

## Notes

- Screenshots in `public/images/` come from the app repo's `docs/images/`.
- The design is neo-brutalist: thick `border-ink` borders, hard offset
  shadows (`shadow-hard*` utilities in `globals.css`), loud accent chips.
  Type is Bricolage Grotesque via `next/font` — the only webfont.
- The download CTA always points at
  `github.com/ARITRA69/notch-911/releases/latest`, so releases need no site
  change.
