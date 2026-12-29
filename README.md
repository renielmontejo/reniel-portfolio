# Reniel Montejo: Developer Portfolio

The portfolio website of Reniel Montejo, software developer.

The project is in Phase 1. It has a responsive layout and placeholder pages. Text in [brackets] still needs real content.

## Stack

- Next.js (App Router) and React
- JavaScript
- CSS Modules and global CSS variables
- ESLint, Playwright and axe
- npm

## Requirements

- Node.js 26
- npm
- Internet access when building, because `next/font` downloads Inter and JetBrains Mono from Google Fonts

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

No environment variables are needed yet. See `.env.example`.

## Scripts

| Command         | Purpose                                         |
| --------------- | ----------------------------------------------- |
| `npm run dev`   | Start the development server                    |
| `npm run build` | Create a production build                       |
| `npm start`     | Serve the production build (run a build first)  |
| `npm run lint`  | Check the code with ESLint                      |
| `npm run test:e2e` | Run the browser tests (run a build first)   |
| `npm run check` | Lint, build and run the browser tests           |

## Tests

The browser tests use Playwright, with axe for accessibility. Install the browser once:

```bash
npx playwright install chromium
```

Then run every check:

```bash
npm run check
```

The tests run against the production build on port 3100, so they do not clash with the development server. `npm run test:e2e` does not build. It stops with an error if the build is missing or older than the code. Run `npm run build` first, or use `npm run check`.

After a run, `npx playwright show-report` opens the results. Failed tests include a trace.

GitHub Actions runs `npm audit` and `npm run check` on pull requests and on pushes to `main`. If a run fails, its test report is kept for 7 days.

## Before launch

- Remove noindex and its test

## Folder structure

```text
.
├── .github/workflows/ci.yml  Quality checks on GitHub
├── src/
│   ├── app/
│   │   ├── about/page.js        About Me
│   │   ├── experience/page.js   Experience
│   │   ├── projects/page.js     All Projects
│   │   ├── services/page.js     My Services and the contact section
│   │   ├── globals.css          Reset, design variables, base type and focus styles
│   │   ├── icon.svg             Browser tab icon
│   │   ├── layout.js            Shared layout, fonts and title template
│   │   ├── layout.module.css    Column layout and skip link
│   │   ├── not-found.js         404 page
│   │   ├── page.js              Overview
│   │   └── page.module.css      Styles shared by the pages
│   ├── components/              One folder per component, with its CSS Module
│   │   ├── Icon/                Inline SVG icons
│   │   ├── MainNav/             Main navigation (the only Client Component)
│   │   ├── ProfileSidebar/      Photo, name, role and main links
│   │   └── TechnicalProfile/    Skills, interests and collaboration
│   └── content/
│       └── site.js              Sidebar content
├── tests/
│   └── e2e/                  Browser and accessibility tests
├── .env.example              Environment variable notes
├── AGENTS.md                 Next.js instructions for coding agents
├── CLAUDE.md                 Project rules for Claude Code
├── eslint.config.mjs         ESLint configuration
├── jsconfig.json             Import alias (`@/*` maps to `src/*`)
├── next.config.mjs           Next.js options and security headers
└── playwright.config.js      Browser test configuration
```
