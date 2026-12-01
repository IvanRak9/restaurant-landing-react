# Olivo — Restaurant Landing Page (React + Tailwind CSS)

A responsive one-page website for a fictional Mediterranean restaurant, built with **React 19, Vite and Tailwind CSS v4**.

🔗 **Live demo:** https://IvanRak9.github.io/restaurant-landing-react/

![Desktop screenshot](screenshots/desktop.png)

| Dark theme | Mobile |
|---|---|
| ![Dark theme](screenshots/dark-menu.png) | <img src="screenshots/mobile.png" alt="Mobile" width="260" /> |

## Features

- ⚛️ **Component-based architecture** — every section is a separate React component
- 🌗 **Light / dark theme** — saved in `localStorage`, respects the system preference, no flash on load
- 🍽️ **Interactive menu** — category tabs + "vegetarian only" filter (`useState` + `useMemo`)
- 📅 **Booking form** — controlled inputs, validation on blur and submit, loading state, success modal
- 🪟 **Accessible modal** — closes on Escape, backdrop click, focuses the button
- ✨ **Scroll animations** via a custom `useInView` hook (IntersectionObserver)
- 📱 **Responsive** navbar with animated burger menu
- 🗂️ All texts and data in one file (`src/data/content.js`) — easy to edit
- 🚀 **Automatic deploy** to GitHub Pages with GitHub Actions

## Tech stack

React 19 · Vite · Tailwind CSS v4 · JavaScript (ES6+) · GitHub Actions

## Project structure

```
src/
├── components/     # Navbar, Hero, About, Menu, Reviews, Booking, Modal, Contacts, Footer…
├── hooks/          # useTheme, useInView
├── data/           # content.js — menu, reviews, opening hours
├── App.jsx
├── main.jsx
└── index.css       # Tailwind import + theme (colors, fonts, animations)
```

## Getting started

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in /dist
npm run lint
```

## Deployment

The workflow in `.github/workflows/deploy.yml` builds and publishes the site on every push to `main`.
One-time setup: **Settings → Pages → Source: GitHub Actions**.

---

*Olivo is a fictional restaurant created for this portfolio project; reviews are sample content.*
