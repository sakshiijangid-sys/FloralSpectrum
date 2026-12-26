# Floral Spectrum

[![License: MIT](https://img.shields.io/badge/License-MIT-ad1457.svg)](./LICENSE)
[![React](https://img.shields.io/badge/React-19.0-61dafb.svg?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178c6.svg?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.2-646cff.svg?logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1-38bdf8.svg?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

An editorial, chromatic journey through **150 curated flower varieties** organized across **10 color phases**. Floral Spectrum pairs modern asymmetric typography with concentric orbital animations, stepped staircase photo galleries, interactive floating petal particles, and crisp botanical specimen notes.

---

## Screenshots

> Preview images illustrate the hero orbital wheel, staircase carousel gallery, and asymmetric detail modal layouts.

### Hero — Concentric Orbital Bloom Rings
![Floral Spectrum Hero Orbital Preview](docs/screenshots/hero-orbital.jpg)

### Gallery — Stepped Staircase Carousel
![Floral Spectrum Staircase Gallery Preview](docs/screenshots/staircase-gallery.jpg)

### Detail Modal — Asymmetric Specimen View
![Floral Spectrum Flower Detail Modal Preview](docs/screenshots/detail-modal.jpg)

---

## Key Features

- **Concentric Orbital Hero**: Three counter-rotating circular rings of 15 curated blooms each (radii `54%`, `40%`, `25%`) with optical depth-of-field blur (`5px`, `3px`, `0px`), radiating chromatic rays on the inner ring, and smooth scroll-linked + ambient rotation. Clicking any crisp inner-ring flower opens its detail modal.
- **Blooming Color Navigation**: Fixed frosted-glass top navigation bar centered across all 10 color phases with blooming petal hover animations, smooth sliding indicator pill, and dynamic accent color matching.
- **Staircase Portrait Carousel**: Each color phase displays 15 portrait (`3:4`) flower photos on a spring-animated stepped staircase—swipe horizontally, click flanking slides, scroll horizontally on trackpads, or use arrow keys to step through. Features large italic serif titles on the upper-right and botanical fun facts in the lower-left corner.
- **Static Editorial Detail Modal**: Clicking the active bloom opens an asymmetric split modal featuring a static, fixed-height portrait photo, specimen index, description, botanical note, keyboard navigation (`ArrowLeft`, `ArrowRight`, `Escape`), and minimal icon-only chevron controls.
- **Interactive Floating Petals**: Lightweight fixed Canvas 2D petal particle field drifting softly across the background, responding gently to downward/upward scroll momentum and parting subtly around the cursor. Harmonizes color smoothly with the active chromatic section.
- **Dynamic Chromatic Transitions**: Background tint, header aura, progress bar, headline script, and floating petals transition seamlessly as visitors move from **Pink** through **Black**.

---

## Color Spectrum

| Phase | Section | Accent | Background Tint | Varieties |
| :---: | :--- | :---: | :---: | :---: |
| 01 | Pink Petals | `#AD1457` | `#FFF0F5` | 15 |
| 02 | Red Petals | `#B71C1C` | `#FFF5F5` | 15 |
| 03 | Orange Petals | `#BF360C` | `#FFF9F2` | 15 |
| 04 | Yellow Petals | `#CA8A04` | `#FEFCE8` | 15 |
| 05 | Green Petals | `#1B5E20` | `#F5FFF5` | 15 |
| 06 | Sky Blue Petals | `#01579B` | `#F5FBFF` | 15 |
| 07 | Blue Petals | `#0D47A1` | `#F5F5FF` | 15 |
| 08 | Purple Petals | `#800080` | `#FAF5FF` | 15 |
| 09 | White Petals | `#FFFFFF` *(dark slate text)* | `#FDFDFD` | 15 |
| 10 | Black Petals | `#1A1A1A` | `#F2F2F2` | 15 |

---

## Technical Specifications & Optimizations

| Area | Specification |
| :--- | :--- |
| **Rendering & Scroll Complexity** | Uses a single `IntersectionObserver` (`O(1)` updates) with `rAF`-gated top/bottom guards instead of per-scroll `getBoundingClientRect()` loops. |
| **Navigation Performance** | Cached `liRefs` array (`O(1)` lookups) and a single mount-only `ResizeObserver` inside `GooeyNav`. |
| **Canvas Particle System** | Constant `O(P)` Canvas 2D loop (12–24 petals scaled by viewport), zero React re-renders on scroll or pointer move, auto-pauses when tab is hidden (`visibilitychange`), respects `prefers-reduced-motion`. |
| **Carousel Efficiency** | Globally cached `springEasing` curves (`Map`), single shared `<style>` injection across all 10 carousel instances, and windowed image rendering (`±4` slides around active index). |
| **Image Delivery** | `preconnect` / `dns-prefetch` hints for `images.pexels.com` and `encrypted-tbn0.gstatic.com`, memoized `getOptimizedImageUrl` (`Map` cache) with CDN compression & quality params (`w`, `h`, `q`, `fit=crop`). |
| **Right-Sized Assets** | Hero outer ring `96×96 (q=60)`, middle ring `128×128 (q=68)`, inner ring `180×180 (q=78, fetchPriority="high")`; staircase slides `360×480 (q=72)`; detail modal `660×880 (q=80)`. |
| **Off-Screen Paint Skipping** | `content-visibility: auto` and `contain-intrinsic-size` applied to below-the-fold sections for faster initial paint and smoother scrolling. |
| **Accessibility** | Semantic landmarks, ARIA live announcements on staircase slides, keyboard navigation (`ArrowLeft`/`ArrowRight`/`Home`/`End`/`Escape`), focus-visible outlines, and full `prefers-reduced-motion` handling. |

---

## Tech Stack

- **Framework**: React 19
- **Language**: TypeScript 5.8
- **Build Tool**: Vite 6.2
- **Styling**: Tailwind CSS 4.1 (`@tailwindcss/vite`, `@theme` tokens)
- **Animation**: Motion (`motion/react` v12) & CSS `linear()` springs
- **Icons**: Lucide React (`lucide-react`)
- **Typography**: Google Fonts — *Barlow*, *Playfair Display*, *Fleur De Leah*, *Dancing Script*, *Inter*

---

## Project Structure

```text
├── docs/
│   └── screenshots/          # README preview visuals
├── public/
│   ├── favicon.ico
│   ├── favicon.png           # Transparent floral favicon
│   └── wildflower-border.png # Footer botanical border artwork
├── src/
│   ├── components/
│   │   ├── ui/
│   │   │   └── staircase-carousel.tsx  # Stepped 3:4 portrait carousel
│   │   ├── FloatingPetals.tsx          # Canvas 2D floating petal particles
│   │   ├── FlowerCard.tsx              # Card component + memoized image optimizer
│   │   ├── FlowerDetailModal.tsx       # Static asymmetric specimen lightbox
│   │   ├── GooeyNav.css                # Scoped blooming nav flower styles
│   │   ├── GooeyNav.tsx                # Blooming color-phase navigation bar
│   │   ├── HeroSection.tsx             # Concentric orbital flower hero
│   │   └── SectionStaircaseGallery.tsx # Phase gallery wrapper + modal state
│   ├── App.tsx               # App shell, IntersectionObserver, dynamic theme
│   ├── constants.ts          # 10 color phases × 15 flowers dataset (150 total)
│   ├── index.css             # Font imports & Tailwind v4 @theme config
│   └── main.tsx              # Application entry point
├── index.html                # Meta tags, favicon, CDN preconnect hints
├── LICENSE                   # MIT License
├── metadata.json             # App metadata
├── package.json              # Scripts and dependencies
├── tsconfig.json             # TypeScript configuration
└── vite.config.ts            # Vite bundler configuration
```

---

## Getting Started

### Prerequisites
- **Node.js** `>= 18.x`
- **npm** `>= 9.x` (or Bun)

### Installation

```bash
git clone <repository-url>
cd floral-spectrum
npm install
```

### Development

Starts the Vite development server on port `3000`:

```bash
npm run dev
```

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start dev server (`vite --port=3000 --host=0.0.0.0`) |
| `npm run build` | Build production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run TypeScript type-checking (`tsc --noEmit`) |
| `npm run clean` | Remove build artifacts (`dist/`) |

---

## Credits & Attribution

- **Header Blooming Flower Buttons**: Adapted from [Uiverse.io by yaroslavas2001](https://uiverse.io/yaroslavas2001/lovely-fox-50) (*MIT License, Copyright © yaroslavas2001 / Iaroslava*).
- **Orbital Hero Inspiration**: Concentric counter-rotating ring geometry inspired by [duyvenvoorde.nl](https://duyvenvoorde.nl/).
- **Photography**: Curated botanical imagery served via Pexels CDN.

---

## License

This project is licensed under the **MIT License** — see the [LICENSE](./LICENSE) file for details.
