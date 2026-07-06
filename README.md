# Raga Designers — Premium Redesign

A ground-up redesign of ragadesigners.com built as a single, richly-animated
landing experience in the spirit of Awwwards / Cuberto / Studio Freight,
using only HTML5, CSS3 and vanilla JS (ES6) — no frameworks.

## Design concept

**Signature idea:** "Raga" is a mode/pattern in Indian classical music, so the
identity leans into that instead of generic corporate visuals: an equalizer /
soundwave motif appears under the hero headline and pulses like a live meter,
and section headers use an italic serif to feel composed rather than typed.

- **Palette** — ink background (`#0B0D12`), marigold gold (`#E8A33D`) and
  peacock teal (`#1F6F6B`/`#2E9A93`) as twin accents, with a rare third violet
  used sparingly in the portfolio grid. Deliberately avoids the generic
  cream+terracotta or near-black+neon-green looks common in AI-generated design.
- **Type** — Fraunces (italic display serif) for headlines and quotes,
  Plus Jakarta Sans for UI/body copy, JetBrains Mono for eyebrows, labels
  and numerals — a nod to the studio's development side.
- **Motion** — GSAP + ScrollTrigger for reveals/stagger/parallax, SplitType
  for word-level headline animation, Lenis for inertia smooth-scroll, a custom
  cursor with magnetic buttons and 3D card tilt, and Swiper for testimonials.

## Content sourcing

All copy — company description, services, stats, process, portfolio project
names/links, testimonials, contact numbers/emails/address, social links — was
pulled from the live ragadesigners.com site (and its /company, /contact,
/web sub-pages) rather than invented. Two exceptions, called out honestly:

- **FAQ section**: not present on the original site. Written from the studio's
  own stated services so it's accurate, not fabricated filler.
- **Team section**: the original site does not publish named team members'
  photos/bios, so no fake headshots or names were invented. "Why Choose Us" /
  "Trusted Partners" (Google, Zoho, AiSensy, Meta, ICANN, Razorpay, Rediff —
  all real, referenced on the source site) stands in for it.

## Structure

```
raga-designers/
├── index.html                 single-page build: hero, about, services,
│                               why-us, process, portfolio, testimonials,
│                               FAQ, contact, footer
├── assets/
│   ├── css/                    variables → reset → typography → layout →
│   │                           utilities → navbar → hero → animations →
│   │                           responsive, all rolled up by main.css
│   ├── js/                     one concern per file (loader, cursor, scroll,
│   │                           navbar, counters, portfolio filter, slider,
│   │                           contact validation, app bootstrap)
│   ├── images/ icons/          empty — this build uses CSS-generated
│                               portfolio tiles + Font Awesome instead of
│                               binary assets, see note below
```

**Note on scope:** the brief's folder tree also lists `pages/` (separate
about/services/portfolio/contact HTML files), a `vendor/` folder with
GSAP/Lenis/Swiper checked in locally, and photographic hero/portfolio imagery.
This build ships as a single polished page loading GSAP/Lenis/Swiper/Font
Awesome from CDN (fast to preview, no build step) with generative SVG/CSS
visuals standing in for photography, since the source site doesn't expose
downloadable high-res project photography to lift ethically. If you want the
multi-page version or locally-vendored libraries next, say the word and I'll
build those out.

## Running it

Just open `index.html` in a browser — no build step. For the smoothest
experience (some browsers restrict `fetch`/module behavior over `file://`),
serve it locally:

```bash
npx serve .
```
