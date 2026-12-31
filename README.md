# Digital Growth Partner — Frontend (`DGP-Frontend-`)

Official web frontend for **Digital Growth Partner** (`digitalgrowthpartner.com`), built with **React 19**, **Vite 8**, and **Tailwind CSS v4**.

## Tech Stack

- **Framework:** React 19 + React Router 7
- **Build Tool:** Vite 8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animations & UI:** Framer Motion / Motion, GSAP, Lenis, Swiper, Lucide React, React Icons
- **3D & Graphics:** Three.js (`@react-three/fiber`, `@react-three/drei`, `ogl`)
- **Payments & HTTP:** PayPal (`@paypal/react-paypal-js`), Axios
- **SEO:** `react-helmet-async`

## Project Structure

```text
dgp-web/
├── public/                 # Static assets, character WebP images, videos, sitemap, sw.js
├── src/
│   ├── assets/             # Logos, illustrations, and bundled media
│   ├── components/         # Reusable UI sections, Navbar, Footer, hero components (`heros/`)
│   ├── data/               # Site metadata and static content config
│   ├── hooks/              # Custom hooks (mouse tracking, gaze zone, floating contact buttons, scroll)
│   ├── pages/              # Top-level routes & individual service pages (`pages/services/`)
│   ├── services/           # API client (`api.js`)
│   ├── App.jsx             # Routes, lazy loading, splash screen, floating actions
│   ├── index.css           # Global styles, fonts, responsive hero overrides, animations
│   └── main.jsx            # Entry point
├── index.html
├── vite.config.js
└── package.json
```

## Available Routes

- `/` — Home (interactive gaze hero, services highlight, portfolio, industries, results, testimonials)
- `/about-us` — About Us
- `/services/*` — SEO, Local SEO, Link Building, PPC (Google Ads), GEO/AEO, Social Media Marketing, Web Design & Development, App Development, Software Development, Video Marketing, Content Marketing, Email Marketing, Influencer Marketing
- `/pricing` — Pricing packages (`/service` redirects here)
- `/payment` — Checkout & PayPal payment page
- `/blog` & `/blog/:slug` — Blog listing and post view
- `/faqs` — Frequently Asked Questions
- `/contact-us` — Contact page

## Getting Started

### Prerequisites

- **Node.js** 18+ (recommended: latest LTS)
- **npm** 9+

### Installation

```bash
npm install
```

### Environment Variables

Create or update your `.env` / `.env.production` file with:

```env
VITE_API_BASE_URL=http://localhost:4001
```

In development, Vite proxies `/api` requests to `http://localhost:4001` (configured in `vite.config.js`).

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build production bundle to `../dgp-backend/react-app` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the project |

## Build Output

`vite.config.js` outputs production builds directly to:

```text
../dgp-backend/react-app
```

Make sure the sibling `dgp-backend` folder exists if deploying directly from the backend server.

## Notes on Hero Media

- Desktop, Android Chrome, and Chromium-based browsers play `/Videos/character%20animation.webm` (VP9 with alpha transparency) when the gaze zone is `CENTER`.
- iOS/iPadOS browsers (WebKit) do not support VP9 WebM alpha transparency and render transparent frames as black, so `HumanModel.jsx` automatically falls back to `/images/character%20front.webp`. To enable animation on iOS too, provide an HEVC-with-alpha `.mov`/`.mp4` (`hvc1`) source before the `.webm` source.
