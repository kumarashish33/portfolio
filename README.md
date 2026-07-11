# Ashish Kumar Portfolio Hub

A modern personal portfolio and developer hub built with Next.js App Router, TypeScript, Tailwind CSS, Markdown content, and a content-first architecture.

## What It Includes

- Portfolio home page
- About, experience, projects, resume, learning, achievements, now, and contact pages
- Blog and notes sections backed by Markdown files
- Search and category filtering for blog posts and notes
- Project filters and a technical case study page
- Dark/light theme toggle
- SEO metadata, sitemap, robots.txt, loading, error, and 404 states

## Content Updates

- Personal data: `data/personal.ts`
- Experience: `data/experience.ts`
- Projects: `data/projects.ts`
- Timeline and achievements: `data/timeline.ts`
- Learning and now page: `data/learning.ts`
- Blog posts: `content/blog/*.md`
- Notes: `content/notes/*.md`

## Development

```bash
pnpm install
pnpm dev
```

## Checks

```bash
pnpm typecheck
pnpm lint
pnpm build
```

## Deployment

The site is ready for Vercel. Push the repository to GitHub, import it in Vercel, and use the default Next.js build settings.

Update `metadataBase`, sitemap URLs, profile links, email, and resume download behavior before publishing publicly.
