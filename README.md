# Krishna Ranode Portfolio

Modern, responsive portfolio built with:

- React.js
- Tailwind CSS
- Framer Motion
- React Router
- EmailJS
- Dark-first UI with light mode toggle

## Run locally

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Environment variables

1. Copy `.env.example` to `.env`
2. Fill your values:

```env
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
VITE_GITHUB_USERNAME=
```

## EmailJS setup

1. Create service/template in EmailJS dashboard.
2. Update `.env` values.
3. Ensure template fields match form keys:
   - `name`
   - `email`
   - `message`

## GitHub integration

- `src/sections/GithubSection.jsx` fetches repos from:
  - `https://api.github.com/users/${VITE_GITHUB_USERNAME}/repos?sort=updated&per_page=6`
- Displays repo cards with stars and forks.

## Content editing guide

- Projects: `src/data/projects.js`
- Certifications: `src/data/certifications.js`
- Timeline: `src/data/timeline.js`
- Testimonials: `src/data/testimonials.js`
- Blog cards: `src/data/blog.js`

Assets:

- Profile image: `public/profile-placeholder.svg` (replace with your own, e.g. `public/profile.jpg`)
- Project images: `public/projects/*`
- Certificate badges: `public/certs/*`
- Resume PDF: `public/resume.pdf`

## Deployment

### Netlify

1. Connect repository.
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Add environment variables from `.env`.

### Vercel

1. Import repository.
2. Framework preset: `Vite`
3. Build command: `npm run build`
4. Output directory: `dist`
5. Add environment variables from `.env`.

## New sections/features included

- Hero, About, Skills (animated bars), Projects preview
- Certifications with animated cards
- Resume section with preview modal
- Timeline (education/experience/achievements)
- Stats counters
- Testimonials slider
- Blog/article placeholders
- Improved GitHub section with skeleton loading
- Contact form with EmailJS
- Sticky blurred navbar + scroll-spy section highlights
- Back-to-top button
- Route/page transitions
