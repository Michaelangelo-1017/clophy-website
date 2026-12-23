# Deploying

The site is hosted on Vercel. Pushing to `main` updates [www.clophy.com](https://www.clophy.com). Pushing any other branch creates a preview link.

## Environment variables

Set these in Vercel under Settings, Environment Variables, for Production and Preview. Redeploy after changing them.

| Name | Used for | If missing |
| --- | --- | --- |
| `YOUTUBE_API_KEY` | Latest episodes on `/podcast` | Placeholder episodes show |
| `N8N_CONTACT_WEBHOOK_URL` | Delivers contact form messages | Visitors are offered a pre-filled email |

Both are server only. Never prefix them with `NEXT_PUBLIC_`.

The contact form sends n8n this JSON: `name`, `email`, `enquiryType`, `message`, `submittedAt`, plus `business` (same as `enquiryType`) and an empty `phone` so the original workflow keeps working.

## Before going live

1. Fill every `TODO` in `lib/site-config.ts` and the story in `app/about/page.tsx`.
2. Set `showDraftTags` to `false`.
3. Read `/privacy` and `/terms`.
4. Run `npm run lint` and `npm run build`.
5. Send yourself a test message from `/contact` on the preview link.

## Domain

`www.clophy.com` is the main address. `clophy.com` should redirect to it in Vercel under Settings, Domains.
