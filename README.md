# The Royal Heritage — Luxury Palace Hotel, Jaipur

A premium hotel website built with React and Vite, designed for the Indian luxury hospitality market. Fully static, no backend required — deploys directly to Cloudflare Pages.
**Live Demo:** https://royal-heritage-iko.pages.dev

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

## Features

- **12+ Sections** — Hero, Rooms & Suites, Amenities, Dining, Gallery, Testimonials, Offers, About, Stats, Contact, Newsletter, Footer
- **Interactive Gallery** — Lightbox with keyboard navigation and category filters
- **Room Booking Flow** — Modal-based room details with image carousel, pricing in INR, and booking form with confirmation
- **Fully Responsive** — Optimized for desktop, tablet, and mobile with no horizontal scroll
- **Premium UI/UX** — Ken Burns hero effect, smooth scroll navigation, animated counters, parallax sections, toast notifications
- **Static Deployment** — All data is bundled client-side; zero API dependencies

## Tech Stack

| Layer     | Technology        |
|-----------|-------------------|
| Framework | React 19          |
| Bundler   | Vite 6            |
| Styling   | CSS3 (custom properties, grid, flexbox) |
| Fonts     | Cormorant Garamond + Montserrat (Google Fonts) |
| Images    | Unsplash          |

## Quick Start

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build for Production

```bash
cd frontend
npm run build
```

Output goes to `frontend/dist/`.

## Deploy to Cloudflare Pages

1. Push this repo to GitHub
2. Go to [Cloudflare Pages](https://pages.cloudflare.com) → Create a project
3. Connect your GitHub repo
4. Set:
   - **Root directory:** `frontend`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
5. Deploy

## Project Structure

```
hotel/
├── frontend/
│   ├── src/
│   │   ├── App.jsx        # Main single-page application
│   │   ├── App.css
│   │   ├── data.js         # Static data (rooms, dining, gallery, etc.)
│   │   ├── index.css        # Complete design system
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## Design & Developed by

**Anshika**

---

Built for the Indian luxury hospitality market.
