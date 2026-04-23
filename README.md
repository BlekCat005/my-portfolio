# Muhamad Rizki — Interactive Portfolio

Modern, animated, dark-themed portfolio built with Next.js App Router, TypeScript, Tailwind CSS, and Framer Motion.

## Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React

## Sections

- Cinematic Hero (animated code card + glow background)
- About (profile, reveal animation, stats)
- Experience (timeline + staggered motion)
- Tech Stack (infinite auto-scrolling marquee)
- Projects (hover lift + perspective feel)
- Contact (animated inputs + social links)
- Minimal footer

## Project Structure

- src/app/layout.tsx — app shell + metadata
- src/app/page.tsx — home entry
- src/app/globals.css — theme + global styling
- src/components/portfolio/PortfolioPage.tsx — page composition + navigation
- src/components/portfolio/sections/* — section components
- src/components/portfolio/ui/* — shared UI helpers
- public/images/profile-avatar.svg — profile placeholder artwork

## Run Locally

1. Install dependencies:

	npm install

2. Start development server:

	npm run dev

3. Open in browser:

	http://localhost:3000

## Production

- Build: `npm run build`
- Start: `npm run start`

## Notes

- Replace social/profile placeholders with real links and media as needed.
- The theme is intentionally dark and uses cyan/violet futuristic accents.
