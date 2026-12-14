# Vine Studio website

Static site: plain HTML, CSS, vanilla JS. No frameworks, build steps or packages.
Hosted on Cloudflare Pages. Keep Google Analytics and `_headers` working.
Vine Studio, Bhaderwah, Doda, Jammu and Kashmir. Tagline: "Websites Done Right."
Email: vinestudio.in@gmail.com. Instagram: https://instagram.com/vinestudio.in

## Design source of truth

- Colours: off-white #FAF8F4, near-black #141214, deep purple #511270 as a small
  accent only (vine, leaves, numbers, links). Light theme only, no dark mode.
- Font: DM Sans 400 and 600. Square or 4px corners, 1px borders, no gradients,
  shadows, emoji or stock illustrations. Max width 1120px.
- Keep the vine line, hero mock, scrolling band, hover preview, pinned steps and
  reveal animations. Disable motion under prefers-reduced-motion. Content must
  stay visible without JavaScript.
- Use the real logo file, not text.
- Exception: the desktop header may use a translucent background, backdrop blur and a light shadow once scrolled.

## Routes
/, /services/, /about/, /contact/, /privacy/, /terms/, /404.html
Delete /founder/ and 301 it to /about/#founders in _redirects. Keep sitemap to
public pages (no 404), with lastmod set to the build date. Use root-relative paths.
Header and footer are identical on every page except aria-current. Nav: Home,
Services, About, Contact, and a demo button to /contact/?type=demo. Footer: logo,
tagline, all public links, email, Instagram, location, "© 2026 Vine Studio. All
rights reserved." Include a skip link, one H1 per page, and an accessible mobile
menu (aria-expanded, Escape closes and returns focus).

## Content rules
- Primary action: free demo. Secondary: get a quote. No prices anywhere,
  including metadata and structured data.
- Seven services: Website design, Website development (business websites and
  one-page landing pages), SEO, Graphic design, Local photoshoot, Video shoot,
  Video edit. Most projects usually take under 7 days, depending on scope.
- Free demo: one temporary page from material the client provides; free, no
  obligation; deleted with their files if the project doesn't go ahead.
- About: #founders lists Ritish Sharma, Aftab Ahmed, Anmol Thakur in that order,
  labelled only "Founder". No portraits, bios, CEO or co-founder wording.
- Services page has numbered cards linking to /contact/?type=quote, plus an FAQ
  (details/summary) with matching FAQPage JSON-LD. Revisions: up to two. Never
  promise search rankings.
- Contact: "Message us on Instagram", email, location, what to send. Form and
  WhatsApp button appear only if FORM_ENDPOINT or WHATSAPP_NUMBER in
  assets/js/config.js are filled. Read ?type=demo and ?type=quote for the heading.
- Privacy and terms: plain English, last updated December 2026, no claims about
  unspecified providers. Pricing is agreed in a written quote.
- Never invent clients, reviews, ratings, statistics or results.

## SEO
Unique title (under 60 characters), description (under 160),