# Manas Omirbi: trilingual personal website

Personal portfolio of a 3rd-year KBTU student (Computer Engineering and Software). Languages: Kazakh, Russian, English. Built for the KBTU Software Engineering course (TSIS #01) with an AI coding assistant (Lovable) and a documented review process.

Live site: https://24b031146.freedev.app

## Pages

Home, Education (with completed subjects), Interests, Achievements, Future plans, Contact. Every page exists in `/kk`, `/ru` and `/en`.

## What is not published

Phone, address, date of birth, student ID, grades, GPA and documents. The site has no login, no backend and no tracking.

## Tech

React 19, TanStack Router/Start (built as a static single-page app), Tailwind CSS 4, Vite. Texts are kept in `src/i18n/content.ts`.

## Run and build

```
npm install --legacy-peer-deps
npm run dev
npm run build
```

Deploy to InfinityFree: copy `.output/public/_shell.html` as `index.html`, plus `assets/`, `favicon.ico`, `robots.txt` and the `.htaccess` from the repo root into `htdocs`.

## Documentation

- Design diagrams (Mermaid source): `docs/diagrams.md`
- Working rules and acceptance criteria for AI agents: `AGENTS.md`
- Requirements, tests, AI evidence and reflection: submitted separately as `01_Report.pdf` and `03_AI_Evidence.pdf`

## Licenses and reused components

- Project template, UI components (shadcn/ui, Radix UI), Tailwind CSS, React, TanStack, Lucide icons: open-source packages (MIT/ISC licenses), listed in `package.json`.
- Fonts: Unbounded and Inter from Google Fonts (SIL Open Font License), loaded from fonts.googleapis.com.
- Text content: written by the owner; Kazakh, Russian and English versions reviewed by the owner.
- No photographs or third-party images are used.

## Known limitations

- Contact address `contact@example.com` is a placeholder.
- Many unused UI components and packages from the template are still in the repository (cleanup planned).
- Fonts are loaded from Google Fonts, which is a third-party request.
