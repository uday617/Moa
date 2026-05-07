# Mall of America — Cinematic Interactive Sales Deck

A premium browser-based sales deck for Mall of America, built as an interactive, non-linear presentation tool for prospective tenants, sponsors, and event partners.

## Live Experience Goals
- Immediate emotional impact within 10 seconds (cinematic loader + hero video)
- Non-linear navigation (sticky nav + floating dot nav)
- Luxury visual language inspired by Apple, Tesla, Hermès
- Clear CTAs driving toward leasing, sponsorship, and event inquiries

## Sections
| Section | Purpose |
|---|---|
| Hero | Cinematic video-first opening |
| By the Numbers | Animated key stats |
| The Property | Location, demographics, pillars |
| Global Reach | International audience data |
| Retail | Tenant mix, filterable by category |
| Luxury | Premium wing positioning |
| Leasing | 4 segmented leasing paths |
| Dining | F&B as destination driver |
| Entertainment | Attractions + differentiators |
| Events | Booking modules + venue capabilities |
| Venues | Full venue guide (4 venues) |
| Sponsorship | Tiers + audience data |
| Contact | Inquiry form with interest selector |

## Tech Stack
- **React + Vite** — component architecture
- **Tailwind CSS** — utility styling
- **Framer Motion** — animations + animated counters
- **GSAP + ScrollTrigger** — scroll-based motion
- **Custom hooks** — useScrollReveal, useCinematicScroll

## Setup & Run
```bash
npm install
npm run dev
```

## Build & Deploy
```bash
npm run build
# Deploy /dist to Vercel, Netlify, or GitHub Pages
```

## Design System
- **Colors:** #080808 black, #c8a96e gold, #f8f5f0 off-white
- **Fonts:** Cormorant Garamond (serif headings), Barlow Condensed (UI labels), Barlow (body)
- **Pattern:** Dark luxury — minimal chrome, max visual impact

## AI Tools Used
- ChatGPT — copywriting, UX strategy, storytelling
- Midjourney / Leonardo — concept imagery ideation
- Claude — code review, component architecture, bug fixes

## Architecture Notes
Modular by design — each section is a standalone JSX component. Expanding to deeper sub-modules (e.g. leasing dashboard, live sponsorship calculator) requires adding a new section file and a nav entry only. No rewrites needed.

## Performance
- Lazy-loaded images throughout
- Video assets served from /public (swap for CDN-hosted assets in production)
- Lightweight animation system with IntersectionObserver-triggered reveals
