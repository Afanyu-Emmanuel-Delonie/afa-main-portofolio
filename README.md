# Afanyu Emmanuel - Portfolio & Service Site

## What this app is

This is Afanyu Emmanuel's public portfolio and freelance-services website. It introduces his software engineering and UI/UX work, explains the kinds of products and services he offers, and gives potential clients ways to explore projects and get in touch.

The site has two parts:

- **Public portfolio:** visitors can learn about Afanyu, browse projects and case studies, review services and experience, and contact him.
- **Private project CMS:** an administrator can sign in and update project content and images without editing source code. Published CMS changes are read by the public pages from Supabase.

## Public experience

The homepage brings the portfolio together as a single scrollable page. It includes an introduction, experience highlights, an about section, service cards, a technology overview, projects, work history, process, testimonials, contact options, FAQs, and a closing call to action.

The site presents five digital service areas: web design and applications, mobile applications, SEO and Google Business Profile, UI/UX design, and e-commerce. Each service points visitors toward the contact section.

Each project has a card on the homepage and can have its own case-study page. Case studies can include a description, technology stack, live and source-code links, overview, problem, solution, outcome, additional sections, tools, a banner, and a gallery. The site also has a separate About page and a custom not-found page.

The public copy supports English and French. Contact options include email, WhatsApp, LinkedIn, GitHub, and a Calendly booking link. The contact form sends submissions through the configured Google Apps Script endpoint to Google Sheets.

## Project dashboard and CMS

The dashboard is for the site administrator. Supabase Auth handles sign-in, and a database allowlist plus Row Level Security restrict access to project editing. The CMS lets the administrator:

- Create, edit, publish, unpublish, reorder, and delete projects.
- Change project titles, URL slugs, descriptions, categories, technology lists, and external links.
- Edit case-study copy and additional sections.
- Upload project banners and gallery images to Supabase Storage, or enter image URLs.

The public homepage, project pages, and sitemap read published projects from Supabase at request time. Drafts stay private. `src/data/projects.js` contains the existing portfolio entries for the one-time CMS import and serves as a fallback when Supabase is not configured.

The Supabase schema and its access policies are in [`supabase/schema.sql`](supabase/schema.sql). The application uses only the Supabase URL and publishable key; privileged database credentials do not belong in browser code.

## Routes

- `/` - portfolio homepage.
- `/about` - biography, principles, experience, and research.
- `/projects/[id]` - project case study.
- `/login` - dashboard sign-in.
- `/dashboard/projects` - project CMS for allowlisted administrators.
- Unknown paths - custom not-found page.

## Technology

- Next.js App Router and React 19.
- Tailwind CSS v4 and Lucide React.
- Supabase Auth, Postgres, and Storage for the CMS.
- Google Apps Script and Google Sheets for contact-form submissions.
- Netlify for deployment.

## Run locally

Requires Node.js 20.9 or newer and npm.

```bash
git clone https://github.com/Afanyu-Emmanuel-Delonie/afa-main-portofolio.git
cd afa-main-portofolio
npm install
npm run dev
```

Open `http://localhost:3000`.

For a production build:

```bash
npm run build
npm start
```

The project needs `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` for Supabase-backed CMS features. Apply `supabase/schema.sql`, create the administrator in Supabase Auth, and add that user's UUID to `public.dashboard_admins` before using the CMS. Set the same public environment variables in Netlify for the deployed site.

## Project structure

- `src/app/` - public routes, dashboard routes, and shared UI.
- `src/app/components/` - homepage sections.
- `src/app/dashboard/projects/` - project CMS interface.
- `src/data/projects.js` - starter portfolio project data and fallback.
- `src/data/translations.js` - English and French interface copy.
- `src/lib/` - project data mapping and Supabase clients.
- `supabase/schema.sql` - database tables, storage bucket, and access policies.
- `public/` - public downloads, favicon, robots rules, and other static assets.

## SEO

Global metadata lives in `src/app/layout.jsx`; route-specific metadata is defined alongside routes. `public/robots.txt` lists crawler permissions, and `src/app/sitemap.js` builds the sitemap from the routes and currently published projects. Update the canonical site URL in these files if the production domain changes.
