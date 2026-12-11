# GOC Global Network — Website (React redesign)

Frontend-only corporate website built with React, Vite, Framer Motion and Lucide React.
There is no backend, database, authentication or payment integration.

## Run it

```bash
npm install
npm run dev            # local development at http://localhost:5173
npm run build          # production build in /dist — pre-rendered, ready for any static host
npm run preview        # serve /dist locally to check the production build
npm run build:single   # one self-contained HTML file in /dist-single (for sharing a preview)
```

Deploy the contents of `/dist` to Netlify, Vercel, cPanel or any static host. No server is needed.

## Performance and SEO

- **Pre-rendered HTML:** `npm run build` renders the whole page to HTML at build time
  (`src/entry-server.jsx` + `scripts/prerender.mjs`, no extra dependencies), then React hydrates it.
  Search engines and link previews see every section's text without running JavaScript.
- **Head tags** (`index.html`): descriptive title and meta description, Open Graph/Twitter tags,
  inline SVG favicon, `robots.txt`, and schema.org `Organization` data (name, phone, email, address, founder).
  Once the live domain is known, add `<link rel="canonical">`, `og:url` and an absolute `og:image`, and a `sitemap.xml`.
- **Images:** responsive `srcSet`/`sizes`, lazy loading below the fold, high priority for the hero, branded fallback if any image fails.
- **Motion:** Framer Motion's `LazyMotion` + `m` components (only the features used), reduced-motion respected site-wide.

## Before going live: finish the content

All copy lives in **`src/content/siteContent.js`**. Components never hard-code text.

Values wrapped in `tbc('…')` are placeholders for content that must be copied word for word
from the current site. They show on the page with a dashed gold underline so nothing
unconfirmed can slip through. Replace each `tbc('…')` with a plain string:

| What | Where in siteContent.js |
| --- | --- |
| Amb. Godwin Okoro's biography (and quote/credentials only if the original site has them) | `leadership.ceo` |
| Social profile URLs | `social` |
| Optional: original service and Why Us descriptions (current ones are marked DRAFT) | `services.items`, `whyChooseUs.points` |
| Optional: longer About text | `about.paragraphs` |

Optional fields left empty (`quote`, `credentials`, `about.paragraphs`, `whyChooseUs.intro`) simply don't render.

## Images

- Stock photography is loaded from Unsplash (free licence) — see `images` in `siteContent.js`.
  Swap in GOC's own photography when available. Every image has a branded fallback.
- **CEO portrait:** put the official photo at `public/images/ceo.jpg` and set `images.ceo = '/images/ceo.jpg'`
  in `siteContent.js`. Until then a monogram plate shows.
- **Logo:** the header and footer use a wordmark (`src/components/ui/Logo.jsx`). Replace the SVG emblem
  with the official logo file when supplied.

## Contact form

`src/components/sections/ContactForm.jsx` validates input and prepares the message, but sends
nothing and makes no network request. It tells the visitor plainly that the message has not been
sent and offers "Open in email app" (addressed to gocglobalnetwork@gmail.com) and "Copy message".
The office map (`MapEmbed.jsx`) loads Google Maps only when the visitor clicks; pass `autoLoad` to show it immediately.

## Structure

```
src/
  content/siteContent.js       all copy, image URLs, links
  styles/tokens.css            design tokens (colours, type scale, spacing, motion)
  styles/global.css            base styles, containers, section tones
  hooks/                       useScrolled, useActiveSection
  utils/                       content (placeholder helpers), maps (Google Maps links)
  components/
    ui/                        Button, SectionHeading, Reveal, Photo, Logo, Text, Icon, CountUp, SocialIcon
    layout/                    Navbar (with mobile menu), Footer
    sections/                  Hero, About, Statistics, Services, Leadership, WhyChooseUs, Contact, ContactForm, MapEmbed
  entry-server.jsx             build-time pre-rendering entry
scripts/prerender.mjs          writes the pre-rendered HTML into the build
```

## Design system

- **Colours:** Deep Navy `#080F1B`, Luxury Gold `#C9A44D`, Slate Blue `#1B2738`, Warm Ivory `#F4F1E9`, White.
  Gold Ink `#82631E` is used for gold text on ivory/white (4.96:1, WCAG AA); bright gold is text only on navy/slate.
- **Type:** Cormorant Garamond (500–600) for headings, Manrope (400–700) for body. Body text is 17px; nothing is under 13px.
- **Layout:** 1240px max content width, fluid gutters, 8px spacing scale (`--space-1`…`--space-11`), breakpoints 640 / 768 / 1024 / 1280px.
- **Rhythm:** dark hero → ivory About → statistics bridging into navy Services → white Leadership → slate Why Choose Us → ivory Contact → navy footer.
- **Motion:** one-time fade-up reveals, subtle hero parallax, hover underlines/rules. All motion respects `prefers-reduced-motion`.
