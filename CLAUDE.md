@AGENTS.md

# Approved stack

- Next.js (App Router), React, JavaScript. No TypeScript.
- CSS Modules plus global CSS variables. No Tailwind or UI library.
- npm
- Hosting: Vercel only
- Later phases, not now: Prisma, a MySQL-compatible database, Vercel Blob, email, login, /admin

# Project rules

- Verify that a file, function or dependency exists before using it.
- Do not change unrelated code or add dependencies without my approval.
- Use Server Components by default. Add "use client" only when needed.
- Never hardcode secrets or invent personal details, projects or achievements.
- Meet WCAG 2.2 AA and design for mobile first.
- Do not store files on the server's disk. Vercel does not keep them.
- Never claim something was tested unless you ran the test.
- Finish one phase, report, then wait for my approval.
