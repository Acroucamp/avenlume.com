# Avenlume website

Next.js (App Router) site for Avenlume – managed cybersecurity (MSSP), starting with Cynet.

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Before you go live

1. **Fill in your details** in `lib/site.ts`: registration number, phone, area and plan features. Plans are priced per device, so no prices are shown on the site. Anything in `[square brackets]` is a placeholder.
2. **Legal pages** are plain markdown in `content/` (`privacy.md`, `paia.md`, `terms.md`). Fill in the brackets there too, and check the PAIA fees against the current regulations.
3. **Your photo:** put it in `public/` (e.g. `public/ashley.jpg`) and replace the placeholder in the About section of `app/page.tsx`.
4. **Cynet partner badge:** once your partner agreement is signed and Cynet's brand guidelines allow it, add the badge to the About section in `app/page.tsx`.

## Contact form email

The form posts to `/api/contact`, which sends the enquiry by email through [Resend](https://resend.com) (free tier is plenty).

1. Create a Resend account and verify the `avenlume.com` domain (add the DNS records it gives you).
2. Copy `.env.example` to `.env.local` and fill in `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL`.
3. On your host, add the same three variables in the project's environment settings.

Until those are set, enquiries are only written to the server log, so test it before relying on it.

The form includes a hidden spam trap, a basic rate limit and a required POPIA consent checkbox.

## Deploy

Easiest is **Vercel** (free hobby plan; check their terms for commercial use, or use the Pro plan):

1. Push this folder to a GitHub repository.
2. Import it at vercel.com → New Project. No settings to change.
3. Add the environment variables above.
4. Under Domains, add `avenlume.com` and update your DNS as instructed.

Any host that runs Node.js 20+ also works: `npm run build && npm start`.

## Where things are

| What | File |
| --- | --- |
| Business details and plans | `lib/site.ts` |
| Homepage sections and copy | `app/page.tsx` |
| Colours, spacing, layout | `app/globals.css` (variables at the top) |
| Header / footer | `components/Header.tsx`, `components/Footer.tsx` |
| Logo (in code) | `components/LogoMark.tsx` |
| Logo files, social image | `public/` |
| Favicon | `app/icon.svg`, `app/apple-icon.png` |
| Legal pages | `content/*.md` |
| Contact form | `components/ContactForm.tsx`, `app/api/contact/route.ts` |

Fonts (Inter and Space Grotesk) are self-hosted from npm, so the site makes no calls to Google.
