# mahanyas.vercel.app

Personal portfolio for Mahanyas Baira, Computer Science student at Colorado State University.

## Stack

Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 3.4, next-themes, lucide-react, Vitest and Playwright.

## Structure

```
app/            layout, page, globals.css (all color, radius and type tokens)
components/     nav, footer, section, theme toggle, sections/*
content/        typed data for every section (edit these to change copy)
public/         Baira_Resume.pdf and images
tests/, e2e/    vitest unit tests and playwright smoke tests
```

## Development

```bash
npm install
npm run dev
npm run typecheck
npm run build
npm test
```

The resume at `public/Baira_Resume.pdf` is the source of truth for dates and numbers on the site.
