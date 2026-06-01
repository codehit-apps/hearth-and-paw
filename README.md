# Hearth & Paw — website design concept

A modern, responsive redesign **concept** for a local pet-sitting and dog-walking
business. Built as a single static page (no build step) to demonstrate how a dated
small-business website could look refreshed.

> **This is a demonstration.** *Hearth & Paw* is a **fictional** brand. All names,
> contact details, prices and testimonials are placeholder samples, and every
> illustration is **original artwork** (hand-drawn inline SVG). No real customer data or
> third-party imagery is used.

## What it shows

- A warm, earthy brand identity — chocolate browns, sage/forest greens and a honey accent
  (a modernised take on a classic countryside pet-care palette).
- The full information architecture a pet-care site needs: hero, about, services
  (dog walking, puppy care, cat & small-animal visits, house sitting), training/puppy
  classes, service-area map, reviews and an enquiry form.
- Distinctive typography (Fraunces + Hanken Grotesk), paper-grain texture, organic shapes,
  a generated paw-trail motif and an illustrated service-area map.

## Tech

- Plain `index.html`, `styles.css`, `script.js` — no framework, no build.
- Responsive (desktop → mobile), accessible, and `prefers-reduced-motion` aware.
- Progressive enhancement: scroll reveals via `IntersectionObserver`, sticky nav, a
  slide-in mobile menu, and a demo enquiry form.

## Run locally

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

---

Concept & design by **Codehit** · marvin@codehit.net
