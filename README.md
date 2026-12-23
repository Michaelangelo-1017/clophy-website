# clophy.com

Personal site of Michaelangelo Agbodike: podcast host, community manager and SaaS founder. Built with Next.js 14 (App Router) and hosted on Vercel at [www.clophy.com](https://www.clophy.com).

## Run it

```bash
npm install
cp .env.local.example .env.local
npm run dev
```

Before pushing, run `npm run lint` and `npm run build`.

## Change the content

Names, numbers, links, guests and images all live in [`lib/site-config.ts`](lib/site-config.ts).

- Anything set to `TODO` shows on the site as a dashed tag. Replace it with the real value and the tag goes away.
- `showDraftTags` controls the small "draft" tags next to copy that is not signed off. Set it to `false` when you are happy with the wording.
- To change the portrait, replace `public/images/portrait.jpg` and adjust `portraitCrop`. The halftone removes blue backdrops. A white backdrop also works.
- To add podcast art, put it in `public/images/` and set `podcastCover`.
- The About story is in [`app/about/page.tsx`](app/about/page.tsx).

## Pages

| Route | What it is |
| --- | --- |
| `/` | Home |
| `/about` | Story, community and podcast |
| `/podcast` | Listen links and latest episodes from YouTube |
| `/contact` | Speaking, podcast guest and collaboration enquiries |
| `/privacy`, `/terms` | Legal pages, text in [`data/legal.ts`](data/legal.ts) |

Old service routes redirect with a 301 in [`next.config.mjs`](next.config.mjs).

## Where things are

- `components/home/`: home page sections
- `components/shared/`: portrait, halftone canvas, tick ring, placeholder tags
- `lib/halftone.ts`: dot drawing, photo sampling and the microphone shape
- `app/globals.css`: all styling, ported from `reference/personal-brand-preview-v2.html`
- `components/home/Testimonials.tsx`: Google reviews, kept but not rendered. Tailwind, Framer Motion and lucide-react are only installed for this.

## Copy rules

No em dashes. Plain, human wording. Never publish an invented number or name, leave it as `TODO`.

See [`DEPLOY.md`](DEPLOY.md) for hosting.
