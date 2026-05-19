# Anshuman Shukla Portfolio

A modern, responsive React + Vite portfolio website for a Computer Science student and aspiring software developer.

## Features
- React + Vite + TypeScript
- Tailwind CSS with glassmorphism and neon glow accents
- Framer Motion animations
- EmailJS contact form integration
- Dark theme by default
- Smooth scrolling and responsive mobile layout
- Hero, About, Skills, Projects, Timeline, Contact, and Footer sections
- Sticky navbar with active section highlighting
- Scroll to top button, loading screen, and premium UI

## Project Structure
- `src/components` — reusable UI components
- `src/pages` — page wrapper
- `src/assets` — placeholder SVG assets
- `src/hooks` — custom hooks
- `src/utils` — shared data and helpers

## Installation
1. Install Node.js (16+ recommended).
2. Install dependencies:

```bash
npm install
```

3. Run development server:

```bash
npm run dev
```

4. Build for production:

```bash
npm run build
```

5. Preview the production build:

```bash
npm run preview
```

## Resume
The downloadable resume is stored at `/public/resume.pdf` and is available from the website via the hero and navbar download buttons.

## Environment Variables
Copy `.env.example` to `.env` and fill in your EmailJS values:

```bash
cp .env.example .env
```

Required variables:
- `VITE_EMAILJS_SERVICE_ID`
- `VITE_EMAILJS_TEMPLATE_ID`
- `VITE_EMAILJS_PUBLIC_KEY`

## Deployment
### Vercel
1. Connect your GitHub repository to Vercel.
2. Set the project root to `/`.
3. Use the build command:

```bash
npm run build
```

4. Use the output directory:

```bash
dist
```

5. Add environment variables in Vercel.

### Netlify
1. Connect your repository to Netlify.
2. Set the build command to:

```bash
npm run build
```

3. Set the publish directory to:

```bash
dist
```

4. Add environment variables in Netlify.

## Notes
- The terminal environment used here did not have `npm` available, so dependency installation could not be run from this session.
- Once Node.js is installed, the site is ready to run and build.
