# Meera Kapoor — Real Estate Portfolio

A premium, boutique-agency personal website for an individual real estate agent.
Built with **Next.js (App Router) + Tailwind CSS + Framer Motion + react-countup**.

## Quick start

```bash
npm install
cp .env.example .env.local   # add your Formspree form ID
npm run dev
```

Open http://localhost:3000.

## Where to replace placeholder content

| What | File |
|------|------|
| Agent name, role, city, phone, email, socials, hero image, photo | `data/site.js` |
| About bio + credentials | `data/site.js` (the `about` object) |
| Services | `data/site.js` (the `services` array) |
| Stats counters | `data/site.js` (the `stats` array) |
| Property listings (cards + detail pages) | `data/listings.js` |
| Testimonials | `data/testimonials.js` |

Listings use Unsplash image URLs as placeholders — swap `images[]` (first entry is the thumbnail) for your own hosted photos in `/public` or a CDN.

To add/remove a property detail page, edit the `listings` array — `app/property/[slug]/page.jsx` generates a route per listing automatically.

## Contact form

The form posts to **Formspree**, so there is no backend. Set `NEXT_PUBLIC_FORMSPREE_ID`
in `.env.local` to your Formspree form ID. Without it the form shows a graceful
"email me directly" fallback.

## Structure

```
app/
  layout.jsx          # fonts, metadata, JSON-LD, nav/footer
  page.jsx            # composes all home sections
  property/[slug]/    # dynamic listing detail pages (SSG)
  globals.css
components/            # Navbar, Hero, About, Services, Stats,
                      # FeaturedListings, Testimonials, Contact,
                      # Footer, Reveal, WhatsAppFloat
data/                 # all editable content (site.js, listings.js, testimonials.js)
public/               # static assets (add favicon, logo, photos)
```

## Deploy

Zero-config on Vercel: import the repo, add `NEXT_PUBLIC_FORMSPREE_ID` as an
environment variable, and deploy. Next.js is natively supported.

## Accessibility & performance

- Semantic HTML5, ARIA labels on interactive controls, visible focus states, AA contrast.
- `next/image` with aspect ratios + lazy loading, scroll-triggered Framer Motion reveals.
- `prefers-reduced-motion` respected.
