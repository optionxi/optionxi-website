<div align="center">

# OptionXi Website

**The website for [OptionXi](https://optionxi.com), a virtual (paper) trading platform for learning the Indian stock market.**

[![Better Stack Badge](https://uptime.betterstack.com/status-badges/v1/monitor/1nbbz.svg)](https://uptime.betterstack.com/?utm_source=status_badge)
![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-06B6D4?logo=tailwindcss&logoColor=white)

[Website](https://optionxi.com) · [Web Terminal](https://app.optionxi.com) · [Android App](https://play.google.com/store/apps/details?id=com.optionxi.app)

<a href="https://saasbrowser.com/en/saas/690769/optionxi" target="_blank" rel="nofollow noopener"><img src="https://static-files.saasbrowser.com/saas-browser-badge-14.svg" alt="OptionXi - SaaS database" width="200" /></a>

</div>

![Home page](docs/screenshots/home.png)

## Features

- Landing page covering screeners, option chain, breakout alerts, algo and strategy builders, pricing and FAQ
- WhatsApp free-trial signup, proxied to a FastAPI service
- Blog powered by Sanity CMS
- Product, tech stack, e-commerce and ERP proposal pages
- Responsive layout

## Screenshots

| Screener | Option chain and alerts |
| --- | --- |
| ![Screener](docs/screenshots/screener.png) | ![Features](docs/screenshots/features.png) |

| How it works | Pricing |
| --- | --- |
| ![How it works](docs/screenshots/how-it-works.png) | ![Pricing](docs/screenshots/pricing.png) |

| Products | Tech stack |
| --- | --- |
| ![Products](docs/screenshots/products.png) | ![Tech stack](docs/screenshots/tech-stack.png) |

| E-commerce | ERP for campus | ERP for manufacturing |
| --- | --- | --- |
| ![E-commerce](docs/screenshots/ecommerce.png) | ![Campus ERP](docs/screenshots/erp-campus.png) | ![Manufacturing ERP](docs/screenshots/erp-manufacturing.png) |

<p align="center"><img src="docs/screenshots/home-mobile.png" alt="Mobile view" width="300" /></p>

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | Next.js 16 (App Router, standalone output), React 19, TypeScript |
| UI | Tailwind CSS, shadcn/ui, Radix, Framer Motion, Lucide |
| Content and data | Sanity, Supabase |
| Deployment | Docker, GitHub Actions, GitHub Container Registry |

## Getting started

You need Node.js 24.

```bash
git clone https://github.com/optionxi/optionxi-website.git
cd optionxi-website
npm ci
# create .env (see below)
npm run dev
```

Open http://localhost:3000.

### Environment variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon key |
| `NEXT_PUBLIC_S3_BUCKET_URL` | Base URL for stock logos |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp number, with country code |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Cloudflare Turnstile site key |
| `FASTAPI_URL` | Signup service URL (server only) |
| `INTERNAL_KEY` | Shared secret for the signup service (server only) |

The blog reads from the Sanity project set in `src/components/sanity/client.ts`. Change it if you fork the repo. The build needs network access to Sanity and Google Fonts.

### Scripts

| Command | Action |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Project structure

```
src/
├── app/          # Pages and API routes
├── components/   # Page sections and UI components
└── lib/          # Supabase client and helpers
public/           # Static assets
```

## Deployment

With Docker Compose (served on port 3002):

```bash
docker compose up -d --build
```

Pushing to `master` runs `.github/workflows/deploy.yml`, which builds an ARM64 image, pushes it to GHCR and deploys it over SSH. It needs the `SERVER_HOST`, `SERVER_USER` and `SSH_PRIVATE_KEY` secrets, the `NEXT_PUBLIC_*` repository variables, and a `.env` file in `~/optionxi-website` on the server.

## Disclaimer

OptionXi is for education only. All trading is virtual, nothing here is investment advice, and the project is not affiliated with NSE or BSE.
