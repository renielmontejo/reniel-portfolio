# Reniel Montejo: Developer Portfolio

The portfolio website of Reniel Montejo, software developer.

The project is in its setup phase. It currently contains one temporary page.

## Stack

- Next.js (App Router) and React
- JavaScript
- CSS Modules and global CSS variables
- ESLint
- npm

## Requirements

- Node.js 20.9 or newer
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

## Folder structure

```text
.
├── src/
│   └── app/
│       ├── globals.css       Reset, design variables and focus styles
│       ├── layout.js         Root layout, fonts and metadata
│       ├── page.js           Temporary home page
│       └── page.module.css   Styles for the home page
├── .env.example              Environment variable notes
├── AGENTS.md                 Next.js instructions for coding agents
├── CLAUDE.md                 Project rules for Claude Code
├── eslint.config.mjs         ESLint configuration
├── jsconfig.json             Import alias (`@/*` maps to `src/*`)
└── next.config.mjs           Next.js options and security headers
```
