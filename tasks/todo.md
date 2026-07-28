# Portfolio Landing Redesign

Editorial, minimalist-but-warm redesign of `pages/index.js`. Replaces current project cards with kikillo.co, pointos.club, victoria.datruq.co.

## Plan
- [x] New CSS module `styles/Landing.module.css` (tokens: #FDF8F3 base, terracotta #E07A5F, olive #3D5A40, mustard #E9C46A, lavender #9B8AA6, charcoal #2B2D42)
- [x] Rewrite `pages/index.js`: Hero / About / Tech index / 3 project chapters / System design spotlight / Notes / Footer
- [x] Fonts: Fraunces + Inter + JetBrains Mono via Google Fonts
- [x] Scroll reveals via IntersectionObserver (<400ms), hand-drawn underline hovers
- [x] SEO: OG tags, Twitter card, JSON-LD Person
- [x] Keep GTM, goat avatar/favicon
- [x] Verify: `npm run build` ✓ + served 200 with all sections rendered

## Projects copy (from live sites)
- Pointos (terracotta): SaaS loyalty cards in Apple/Google Wallet, Latam. Push, geo alerts, AI assistant. Metric: "0 apps to install"
- Kikillo (olive): consulting LLC site. Metric: "98% client retention"
- Victoria (lavender): baby-shower gift registry, Stripe checkout, any country. Metric: "1 checkout, any country"

## Notes
- Email: hola@datruq.co (confirm with user)
- Socials: x.com/datruq, github.com/datruq
