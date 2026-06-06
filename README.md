# GiGi Energy Drink

A bold, premium energy drink landing page built for the Gen Z audience. Features a dark theme with electric lime accents, Lenis smooth scrolling, and Framer Motion animations throughout.

## Features

- **Lenis Smooth Scrolling** — buttery smooth scroll with customized lerp and duration
- **Framer Motion Animations** — spring-based parallax, staggered reveals, 3D tilt cards, magnetic hover effects
- **Click Spark Effect** — interactive spark burst on every click
- **Glassmorphism Navigation** — sticky header with blur backdrop that transforms on scroll
- **Interactive Flavor Carousel** — product showcase with per-flavor background color transitions
- **3D Bento Grid** — mouse-tracking tilt cards with animated borders and shine effects
- **Mobile-First Responsive** — optimized for all screen sizes

## Sections

1. Hero with parallax product image and animated badges
2. Flavor carousel with product imagery
3. Formula & Benefits bento grid
4. Brand activations cards
5. Instagram social feed section
6. Newsletter signup footer

## Tech Stack

- [Next.js](https://nextjs.org/) (App Router)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Lenis](https://lenis.darkroom.engineering/) smooth scroll
- [shadcn/ui](https://ui.shadcn.com/) components
- TypeScript

## Getting Started

```bash
# Install dependencies
pnpm install

# Start the dev server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Design Tokens

| Token | Value |
|---|---|
| Background | `#121212` (dark charcoal) |
| Accent | `#AFFF00` (electric lime) |
| Typography | Compressed bold headlines, monospace tech specs |

## Customization

Swap product images in `/public/images/`, update colors in `app/globals.css`, and edit copy directly in each component under `/components/`. The modular structure makes it straightforward to adapt for any beverage or lifestyle brand.
