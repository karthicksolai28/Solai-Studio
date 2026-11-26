# Marina Studio: Design Agency Homepage

A responsive homepage for a fictional design agency, built for the Next.js Developer Internship task.

## Setup

```bash
npm install
npm run dev      # open http://localhost:3000
npm run build    # production build
npm start        # run the production build
```

Needs Node.js 18.18 or newer.

## Tech stack

- Next.js 15 (App Router) and React 19, JavaScript, functional components only
- Tailwind CSS v4 (theme colours are CSS variables, so dark mode needs no extra classes)
- `next/image` for image optimization, `next/font` for Bricolage Grotesque and DM Sans
- Deployed on Vercel

## Folder structure

```
app/
  layout.js            fonts, SEO metadata, theme script
  page.js              puts the 4 sections together
  globals.css          colours, theme variables, animations
  api/contact/route.js contact form endpoint
components/            one component per section, plus small reusable pieces
  Hero, Services, Portfolio, Contact
  ServiceCard, ProjectCard, FormField, Button, SectionHeading
  Navbar, ThemeToggle, KolamGrid, Footer, icons
data/                  services and projects content (edit here, not in JSX)
lib/validate.js        form validation shared by browser and server
public/projects/       original SVG thumbnails
```

## Features

- Hero with agency name, tagline, two call-to-action buttons and an illustration
- 4 service cards with icons
- 6-project portfolio grid with hover zoom
- Contact form with name, email and message, validation, loading state and success message
- Dark mode toggle that remembers your choice and has no flash on load
- SEO metadata (title, description, Open Graph), favicon, mobile menu, keyboard focus styles
- Animations respect `prefers-reduced-motion`

## Assumptions

- Agency, projects and email address are made up for the demo.
- Project thumbnails are original SVG artwork, so no copyrighted images are used.
- The contact form posts to `/api/contact`, which validates the data and logs it. To receive real messages, add an email service (Resend, Nodemailer) inside `app/api/contact/route.js`.

## Deploy

1. Push this repo to GitHub.
2. Import it on vercel.com. No settings need changing.
