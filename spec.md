# Chronos Watch Store

## Current State
A restaurant website (Aroma Bistro) with: hero section, menu highlights (3 dish cards), about section, events list, reservation form, contact info, and footer. Backend has menu items, restaurant info, and reservation logic.

## Requested Changes (Diff)

### Add
- Watch product catalog with categories: Luxury, Sport, Classic, Limited Edition
- Shopping cart (add/remove items, quantity, total)
- Product detail modal (click a watch card to see details)
- "Add to Cart" button on each product card
- Cart icon in header showing item count
- Checkout form (name, email, shipping address) that submits an order to the backend
- Brand story / About section rewritten for a watch brand
- Features section (craftsmanship, warranty, free shipping highlights)

### Modify
- Branding: "Aroma Bistro" → "CHRONOS" (watch brand)
- Nav links: Home, Collection, About, Features, Contact
- Hero: watch-themed headline and CTA buttons ("Shop Now", "View Collection")
- Menu Highlights section → Product Collection (watch cards with image, name, category, price, Add to Cart)
- About section: update copy and stats for a watch brand (years of craftsmanship, watches sold, countries served)
- Events section → Features/Highlights section (3 value props: Swiss Movement, 5-Year Warranty, Free Worldwide Shipping)
- Reservation/Contact section → Checkout + Contact section
- Footer: updated brand name, links, and tagline
- Color scheme: shift from warm wine/bistro tones to a sophisticated dark/silver/gold watch aesthetic

### Remove
- Restaurant-specific content (food menu, Chef Bellini, Michelin stars, dining hours)
- Reservation form fields (date, time, guests)
- Private dining card
- Jazz/wine/chef events

## Implementation Plan
1. Generate 4 watch product images and new hero background
2. Rewrite backend: replace MenuItem/ReservationRequest with Watch product and Order types
3. Rewrite frontend App.tsx as a watch e-commerce store:
   - Header with cart icon + item count
   - Hero section with watch brand copy
   - Product collection grid (4+ watches)
   - About/brand story section
   - Features section (3 value props)
   - Checkout + contact section
   - Footer
4. Implement cart state (React useState), product modal, and order submission
