<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

- Site text lives only in src/i18n/content.ts (kk/ru/en); routes are /$lang/<page> so the language switcher keeps the current page. Why: translations separate from layout.
- Only use facts the owner provided; missing info shows a "To be added" placeholder. Why: owner forbids invented claims.

## Project scope (Manas Omirbi personal website)

Trilingual (Kazakh, Russian, English) personal portfolio, 6 pages, no backend, no login, no data collection. Hosted free on InfinityFree (static files).

## Commands

- Install: `npm install --legacy-peer-deps`
- Dev server: `npm run dev`
- Static production build: `npm run build` (output in `.output/public`; copy `_shell.html` as `index.html` plus `assets/`, `favicon.ico`, `robots.txt` and `.htaccess` to `htdocs`)
- Tests: `npm test`

## Conventions

- All visible text lives in `src/i18n/content.ts` for kk, ru and en. Never hard-code text in components.
- Routes are `/$lang/<page>` so the language switcher keeps the visitor on the same page.
- `<html lang>` and the page title must follow the active language (see `src/components/useLang.ts`).
- Palette: flat near-black/gray surfaces, 1px borders, 2-4px radius, one red accent (#d7263d); no glows, gradients or shadows. Why: owner wants a hand-designed look.
- Never publish: phone, address, date of birth, student ID, grades, GPA, documents.
- Only facts provided by the owner; no invented achievements or skills.
- No secrets in the repository; no analytics or tracking scripts.

## Acceptance criteria

- AC-01 Language switch on any page keeps the same page (kk/ru/en).
- AC-02 Education page shows KBTU, major and School No. 47.
- AC-03 Subject list has names only: no grades, scores or GPA.
- AC-04 On a 360 px screen the menu opens and nothing overflows horizontally.
- AC-05 Contact page has a mailto link and no phone or address.
- AC-06 Theme toggle works and text stays readable in both themes.
- Public site must open over HTTPS and direct links like `/kk/education` must not return 404.

