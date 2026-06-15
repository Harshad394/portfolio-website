# Harshad Waghmare - Developer Portfolio

A modern dark portfolio website for a full-stack MERN developer, built with the Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, and Lucide React icons.

## Features

- Recruiter-focused hero, about, skills, experience, education, resume, and contact sections
- Server-rendered GitHub repositories with cached fetching and graceful placeholder fallback
- Responsive sticky navigation with mobile menu and subtle motion
- SEO metadata, loading states, accessible controls, and performance-friendly static hero artwork
- Downloadable placeholder resume asset ready to replace with a final CV

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create local environment values:

   ```bash
   cp .env.example .env.local
   ```

3. Replace placeholder values in `.env.local` with the correct GitHub username, email, and LinkedIn URL.

4. Replace `public/Harshad-Waghmare-Resume.pdf` with the final resume PDF.

5. Start development:

   ```bash
   npm run dev
   ```

6. Create a production build:

   ```bash
   npm run build
   ```

## GitHub Projects Integration

`lib/github.ts` requests the six most recently updated, non-fork, non-archived repositories for `GITHUB_USERNAME`:

```ts
fetch(`https://api.github.com/users/${profile.githubUsername}/repos?sort=updated&per_page=6`, {
  headers: { Accept: "application/vnd.github+json" },
  next: { revalidate: 3600 },
});
```

The projects section uses repository descriptions, language/topics, GitHub URLs, and repository homepage links when present. If the username is not configured, the request fails, or no suitable repositories exist, polished placeholder project cards are rendered instead.

For higher GitHub API limits in production, extend the request with a server-only token stored in an environment variable.

## Folder Structure

```text
app/
  globals.css          Global theme and typography
  icon.svg             Site icon
  layout.tsx           Metadata and application shell
  loading.tsx          Route loading state
  page.tsx             Home page composition
components/
  layout/              Navbar and footer
  sections/            Portfolio content sections
  ui/                  Container, buttons, headings, and reveal motion
lib/
  content.ts           Profile and portfolio content
  github.ts            Typed GitHub API integration
  utils.ts             Class utility
public/
  hero-background.png  Generated hero artwork
  Harshad-Waghmare-Resume.pdf  Replaceable resume placeholder
```

## Customize Before Deployment

- Update contact details and GitHub account via environment variables.
- Replace the placeholder resume and update experience/project copy where needed.
- Connect the contact form UI to a form endpoint, email provider, or backend route before publishing.
