# Shubham S. Kumbhar - Personal Website

Personal portfolio for **Shubham S. Kumbhar**, a robotics Ph.D. candidate at the University of Delaware. Built with Astro and Tailwind CSS, and deployed to GitHub Pages.

**Live site:** https://shubhamsk1999.github.io/

## Stack

- [Astro](https://astro.build/) - static site generator
- [Tailwind CSS](https://tailwindcss.com/) - styling
- TypeScript
- GitHub Actions + GitHub Pages

## Local development

Node **22.23.4+** is required. The repo includes `.nvmrc` (Node 24).

```bash
source ~/.nvm/nvm.sh
nvm install
nvm use
npm install
npm run dev
```

The dev server runs at `http://localhost:4321`.

```bash
npm run check    # Astro + TypeScript checks
npm run build    # production build to dist/
npm run preview  # preview the production build
```

## Where to edit content

| What | Where |
| --- | --- |
| Name, email, social links, nav, research interests | `src/data/site.ts` |
| Education, skills, and research focus areas | `src/data/academics.ts` |
| Project cards and project detail pages | `src/data/projects.ts` |
| Publications, statuses, links | `src/data/publications.ts` |
| Home page | `src/pages/index.astro` |
| Leadership & service page | `src/pages/leadership.astro` |
| Leadership/mentorship data | `src/data/leadership.ts` |
| Projects page (projects and technical skills) | `src/pages/projects/index.astro` |
| Project detail template | `src/pages/projects/[slug].astro` |
| Publications page | `src/pages/publications.astro` |
| About redirect (`/about/` → `/`) | `src/pages/about.astro` |
| Experience redirect (`/experience/` → `/projects/`) | `src/pages/experience.astro` |
| Resume redirect (`/resume/` → PDF) | `src/pages/resume.astro` |
| Contact page | `src/pages/contact.astro` |
| Theme colors, fonts, shared styles | `src/styles/global.css` |

### Projects

Each project in `src/data/projects.ts` has a `detailLevel`:

- `full` - overview, contributions, publications
- `bullets` - same overview and contributions sections, with an in-preparation notice (used for unpublished/in-preparation work)

To add a project, add an entry to `projects` and place its cover/gallery images in `public/images/projects/`. If it has a YouTube video, set `youtubeId`. For a self-hosted video, set `video: { src, poster, title }`.

### Publications

Update `src/data/publications.ts` as papers move through review. Status values are `Published`, `Accepted`, `Preprint`, `Under review`, and `In preparation`.

### Resume

Replace `public/resume/Shubham_Kumbhar_Resume_2026.pdf` (the legacy `Shubham_Kumbhar_Resume.pdf` copy is kept for existing links). Every Resume/CV link on the site opens the PDF in a new browser tab; there is no forced download. The old `/resume/` URL redirects to the PDF, `/about/` redirects to the home page, and `/experience/` redirects to `/projects/`.

### Images and video

Project images are pre-optimized WebP files in `public/images/projects/`. To convert a new image:

```bash
convert input.jpg -resize '1600x1600>' -strip -quality 84 public/images/projects/output.webp
```

The LiDAR navigation video is self-hosted at `public/videos/lidar-navigation.mp4` (1080p, ~44 MB). Other project videos use lazy-loaded YouTube embeds. To replace the self-hosted video, keep it web-optimized:

```bash
ffmpeg -i input.mp4 -c:v libx264 -preset medium -crf 22 -an -movflags +faststart public/videos/lidar-navigation.mp4
```

## Preview mode (hide from search)

`src/data/site.ts` currently has `preview: true`. In this mode:

- Every page includes `noindex, nofollow, noarchive, nosnippet, noimageindex`.
- `public/robots.txt` disallows all crawlers.

This hides the site from search engines, but **it is not private**: anyone with the URL can still access it, and the source repo is public. For true access control, use a host with authentication (for example Cloudflare Pages + Cloudflare Access) or take the site offline.

To make the site public later:

1. Set `preview: false` in `src/data/site.ts`.
2. Replace `public/robots.txt` with:
   ```txt
   User-agent: *
   Allow: /

   Sitemap: https://shubhamsk1999.github.io/sitemap-index.xml
   ```
3. Commit and push to `main`.

## Deployment

The site is configured for `shubhamsk1999.github.io`, a GitHub Pages **user site**.

1. Push changes to the `main` branch.
2. `.github/workflows/deploy.yml` builds the site with `withastro/action` and deploys it with `actions/deploy-pages`.
3. In the GitHub repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

The site is available at https://shubhamsk1999.github.io/.

### Using a different repo or custom domain

`astro.config.mjs` auto-detects the GitHub repository and sets the base path for project pages. For a custom domain, add a `public/CNAME` file containing the domain, and point DNS to GitHub Pages. Set `SITE_URL` in the workflow if the canonical URL differs.

## Design notes

- Light, minimal academic-portfolio theme inspired by chryskar.github.io: white background, Open Sans, blue links, centered text navigation, 15px rounded tiles with strong shadows, and an icon-only footer.
- Streamlined hub navigation: Home, Projects, Publications, Leadership, Contact, plus a direct Resume PDF link. Research experience details appear on each project page, technical skills are on the Projects page, and education is on Home.
- Resume/CV links open the PDF in a new browser tab (no `download` attribute).
- Lazy YouTube facades: no YouTube iframe loads until the play button is clicked.
- SEO metadata, Open Graph image, JSON-LD Person schema, sitemap, and robots.txt.
- Responsive layout, keyboard-accessible navigation, reduced-motion support.

## Credits

Content and research by Shubham S. Kumbhar. Built with Astro.
