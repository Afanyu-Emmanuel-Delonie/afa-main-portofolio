# Afanyu Emmanuel — Portfolio & Service Site

A personal portfolio and freelance service site built with Next.js App Router, React, and Tailwind CSS v4. It showcases projects, skills, experience, services, and contact options.

## Stack

- Next.js App Router with React 19
- Tailwind CSS v4
- Lucide React icons
- Static generation for project case studies
- Contact form connected to Google Apps Script and Google Sheets

## Development

Requires Node.js 20.9 or newer and npm.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production

```bash
npm run build
npm start
```

The app uses Next.js server output and is configured for Netlify's Next.js runtime. Project detail pages are generated from `src/data/projects.js` at build time.

## Routes

- `/` — portfolio homepage
- `/about` — about page
- `/projects/[id]` — project case studies generated from project data
- Unknown paths use the App Router not-found page

## Content and assets

- `src/data/projects.js` contains project details and galleries.
- `src/data/translations.js` contains English and French copy.
- `src/app/components/` contains the site sections.
- `src/assets/` contains imported images and the resume source; public downloads and SEO assets live in `public/`.

## Contact form

The contact form posts to the configured Google Apps Script endpoint in `src/app/components/Contact.jsx`. Update that endpoint there if the deployment changes.

## SEO and deployment

Global metadata is defined in `src/app/layout.jsx`; page metadata is colocated with each route. `public/robots.txt` retains crawler permissions; `src/app/sitemap.js` generates the sitemap from the current routes and project data. Update the canonical host in the metadata, robots file, and sitemap when the production domain changes.
