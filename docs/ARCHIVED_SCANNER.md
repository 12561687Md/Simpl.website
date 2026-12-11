# Archived: the local-business scanner

Archived 2026-12-01. The free market report at `/report` replaced it as the site's lead magnet and instant demo. Everything still works; nothing on the site links to it.

## Where it is

| What | Where now | Notes |
|---|---|---|
| Scan landing page | `app/archive/scan/page.tsx` -> `/archive/scan` | noindex, nofollow |
| Old results page | `app/archive/results/` -> `/archive/results` | noindex, nofollow |
| Scan report for emailed links | `app/audit/` -> `/audit?place=...` | Unchanged on purpose: links already emailed keep working |
| Components | `app/components/Scan*.tsx`, `BusinessSearch.tsx`, `UrlFallbackScanner.tsx`, `ReviewProfileCards.tsx`, `ScanCounter.tsx` | Not moved, so imports did not change |
| API routes | `app/api/places/*`, `app/api/scan/authorize`, `app/api/capture-email` | Not moved: the archived pages call them |
| Backend | `POST /scan/quick`, `/scan/full`, `/scan/serp-board` on the production API | Unchanged. The new report also calls `/scan/full` |

Redirects (`next.config.ts`, temporary 307): `/scan` and `/results` open `/report`. `/scan?url=...` links in older emails land on `/report` too. Both archive paths are left out of the sitemap (`next-sitemap.config.js`).

## How to bring it back

1. Move `app/archive/scan` back to `app/scan` and `app/archive/results` back to `app/results`, and change their imports from `../../` back to `../`.
2. Delete the `/scan` and `/results` redirects in `next.config.ts` and the `/archive/*` exclude in `next-sitemap.config.js`.
3. Point the `/archive/scan` links back to `/scan`: `app/components/ScanTool.tsx` (the `/archive/results` link), `app/api/capture-email/route.ts`, `app/lib/emails/contact-confirmation.ts`, and the "Scan before you reply" link in `app/api/contact/route.ts`.
4. Set the page metadata back to indexable if it should rank again, and add it to the sitemap.
5. Link it from wherever it should appear. `REPORT.href` in `app/lib/os/site.ts` controls every "Get my market report" button; leave it on `/report` unless the report is being retired too.
