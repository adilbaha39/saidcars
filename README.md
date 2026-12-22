# SAIDCARS website

Next.js 14 (App Router) · TypeScript · Tailwind CSS · Lucide icons. Four languages (fr default, en, ar RTL, es), WhatsApp booking, SEO foundation.

## Install & run
```bash
npm install
cp .env.example .env.local   # then edit values
npm run dev                  # http://localhost:3000 (redirects to /fr)
npm run typecheck && npm run lint
npm run build && npm start   # production
```
Requires Node 18.18+. The build downloads Google Fonts (Montserrat, Noto Sans Arabic), so it needs internet access.

## Structure
```
src/app/[lang]/…      pages: home, cars, cars/[slug], about, contact, economy-cars,
                      luxury-cars, tourist-transport, legal/privacy, legal/terms, site-map
src/app/sitemap.ts, robots.ts
src/components/       Header, Footer, Hero, VehicleCard, CarsExplorer (filters), Gallery, ContactForm…
src/data/vehicles.ts  centralized vehicle data (DEMO)
src/config/site.ts    site config from env variables + route map
src/i18n/             config + dictionaries (fr, en, ar, es) — typed: a missing key is a build error
src/lib/              whatsapp, seo, schema, validation, vehicles helpers
src/middleware.ts     redirects / and unprefixed paths to /fr
public/images/        placeholder SVGs (replace with real photos)
```

## Environment variables (see `.env.example`)
`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_WHATSAPP_NUMBER` (digits only, international format; default 212725950908 = number on the Google Business Profile),
`NEXT_PUBLIC_PHONE_DISPLAY`, `NEXT_PUBLIC_CONTACT_EMAIL`, social URLs (footer icons appear only when set),
`NEXT_PUBLIC_PRICES_ARE_REAL` (enables Offer structured data). No secrets are used.

## Deployment
Vercel: import the repo, set the env variables, deploy. Any Node host: `npm run build && npm start`.
Set `NEXT_PUBLIC_SITE_URL` to the production domain so canonical, hreflang and sitemap URLs are right.

## Replacing demo content
1. `src/data/vehicles.ts`: real models, prices, seats, availability. Optional per-language `content`.
2. Photos: add files under `public/images/vehicles/<slug>/` and list them in `images`. Replace `public/images/hero/*.svg`
   (saidcars-hero-ltr, saidcars-hero-ar, saidcars-marrakech*, hero-van, marrakech) with real photography (use .jpg/.webp: they are then optimized by next/image).
3. Logo: `src/components/Logo.tsx` is a text/SVG approximation of the reference logo; swap in the real logo file.
4. Text: `src/i18n/dictionaries/*.ts`.

## Information still required from SAIDCARS
- Confirm the WhatsApp number (212725950908 used), and the Facebook / Instagram / Google Maps URLs.
- Real vehicle inventory, prices, seats, luggage, fuel, transmission, availability, photos (5 per vehicle suggested).
- Real rental conditions (deposit, insurance, mileage, minimum age, fuel policy) and final Terms / Privacy text.
- Confirmation of claims taken from the designs: 24/7 assistance, airport delivery, VIP service, long-term rental,
  professional drivers and airport transfers (tourist transport), languages spoken.
- Business address (for LocalBusiness schema) and Google Business Profile link if any.
- Native-speaker review of the Arabic and Spanish copy.

## Deliberate differences from the reference designs
- **SUV & 4x4 removed** (brief says not a separate category): home tiles show Economy / Luxury / Tourist / All; footer link replaced by VIP / Airport.
- **No invented social proof**: rating "4.9 (124 avis)", "1000+ clients", "4.9/5", "Avis clients" tab, "Très demandée" badge and
  "Annulation gratuite" are replaced by factual items (Marrakech, 4 languages, WhatsApp booking, 3 services).
- Phone number shown in the designs (+212 6 61 234 567) is not used; the configurable placeholder is shown.
- Toyota RAV4 (SUV) not included in demo data.
- Added only where required by the brief: language-aware WhatsApp message, validation errors, date fields on the detail page, privacy/terms/site-map pages.

## SEO summary
SSR/static generation for every page and language; unique title/description per page and language; canonical + hreflang (+x-default);
Open Graph + Twitter; JSON-LD (AutoRental, BreadcrumbList, Product — Offer only if prices are real); `sitemap.xml` with alternates and every vehicle URL;
`robots.txt`; semantic landmarks and one `h1` per page; next/image; clean URLs `/{lang}/cars/{slug}`; unique natural SEO text on cars/economy/luxury/tourist/home.

## Status of testing
This package was written in an environment without internet access, so `npm install`, `npm run build` and browser tests
**could not be run there**. Done: static type-check of dictionaries, data and libraries (all four languages share one typed shape).
To do on your side before launch: `npm run typecheck`, `npm run lint`, `npm run build`, then check each page in fr/en/es/ar (RTL) on mobile and desktop,
the filters on /cars, the contact form message and every link, and compare with the reference designs.

## URLs (keyword slugs)
Public URLs contain the page keyword in each language; slugs are defined in `src/config/slugs.ts`.
Internal routes (`/fr/cars`, …) are redirected (308) to the keyword URL by `src/middleware.ts`, and keyword URLs are rewritten to the internal folders.
To change a slug, edit `slugs.ts` only (links, sitemap, canonical and hreflang follow automatically).
