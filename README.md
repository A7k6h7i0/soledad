# Soledad Theme Replica

A responsive replica of the **Soledad** multi-concept blog & magazine WordPress theme demo, rebuilt with modern tooling for ThemeForest-style showcases.

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion** (hero slider, scroll reveals, hover interactions)
- **Lucide React** (icons)
- **Picsum Photos** (reliable, always-working image URLs)

## Features

- Sticky header with mobile menu & search
- Auto-rotating hero slider with manual controls
- Category navigation tabs
- Magazine layout sections: Lifestyle, Fashion, Health, Style, Videos, Latest Posts
- Featured tech band (dark section)
- Sticky sidebar with popular posts & subscribe widget
- Fully responsive from mobile to desktop

## Getting Started

```bash
cd soledad-theme
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/              # Next.js pages & global styles
├── components/
│   ├── home/         # Homepage sections
│   ├── layout/       # Header, Footer, Sidebar
│   └── ui/           # Reusable cards & UI primitives
└── lib/              # Mock data, types, utilities
```

## Notes

This is a **design replica** for portfolio/ThemeForest preview purposes. Content uses placeholder photos from [picsum.photos](https://picsum.photos).
