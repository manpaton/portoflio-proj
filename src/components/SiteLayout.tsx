import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { Menu, Moon, Snowflake, Sun, X } from "lucide-react";
import { LANGS, PAGES, content, type PageKey } from "@/i18n/content";
import { useLang } from "./useLang";

export function pageTo(key: PageKey) {
  const path = PAGES.find((p) => p.key === key)?.path ?? "";
  return (path ? `/$lang/${path}` : "/$lang") as "/$lang";
}

function currentPage(pathname: string): PageKey {
  const seg = pathname.split("/").filter(Boolean)[1] ?? "";
  return PAGES.find((p) => p.path === seg)?.key ?? "home";
}

function LangSwitcher() {
  const { lang, t } = useLang();
  const page = currentPage(useLocation().pathname);
  return (
    <nav aria-label={t.ui.language} className="flex rounded-full border border-border bg-card/60 p-1 text-xs font-semibold">
      {LANGS.map((l) => (
        <Link
          key={l}
          to={pageTo(page)}
          params={{ lang: l }}
          hrefLang={l}
          lang={l}
          aria-current={l === lang ? "true" : undefined}
          title={content[l].langName}
          className={`rounded-full px-3 py-1.5 uppercase transition-colors ${l === lang ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
        >
          {l}
        </Link>
      ))}
    </nav>
  );
}

function ThemeToggle({ label }: { label: string }) {
  const [dark, setDark] = useState(false);
  useEffect(() => setDark(document.documentElement.classList.contains("dark")), []);
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={dark}
      onClick={() => {
        const next = !dark;
        setDark(next);
        document.documentElement.classList.toggle("dark", next);
        try { localStorage.setItem("theme", next ? "dark" : "light"); } catch { /* ignore */ }
      }}
      className="grid h-9 w-9 place-items-center rounded-full border border-border text-foreground transition-colors hover:bg-accent"
    >
      {dark ? <Sun className="h-4 w-4" aria-hidden /> : <Moon className="h-4 w-4" aria-hidden />}
    </button>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  const { lang, t } = useLang();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);

  const links = PAGES.map((p) => (
    <Link
      key={p.key}
      to={pageTo(p.key)}
      params={{ lang }}
      activeOptions={{ exact: true }}
      activeProps={{ className: "text-foreground after:scale-x-100", "aria-current": "page" }}
      className="relative py-1 text-sm font-medium text-muted-foreground transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-primary after:transition-transform hover:text-foreground hover:after:scale-x-100"
    >
      {t.nav[p.key]}
    </Link>
  ));

  return (
    <div className="frost-bg flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">
        {t.ui.skip}
      </a>
      <header className="sticky top-0 z-40 border-b border-border bg-background/75 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
          <Link to="/$lang" params={{ lang }} className="flex items-center gap-2 font-display text-lg font-bold text-foreground">
            <Snowflake className="h-5 w-5 text-primary" aria-hidden />
            {t.siteName}
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-6 lg:flex">{links}</nav>
          <div className="flex items-center gap-2">
            <LangSwitcher />
            <ThemeToggle label={t.ui.theme} />
            <button
              type="button"
              className="grid h-9 w-9 place-items-center rounded-full border border-border lg:hidden"
              aria-label={open ? t.ui.close : t.ui.menu}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <X className="h-4 w-4" aria-hidden /> : <Menu className="h-4 w-4" aria-hidden />}
            </button>
          </div>
        </div>
        {open && (
          <nav id="mobile-menu" aria-label="Mobile" className="animate-fade-in flex flex-col gap-3 border-t border-border px-5 py-4 lg:hidden">
            {links}
          </nav>
        )}
      </header>
      <main id="main" tabIndex={-1} className="mx-auto w-full max-w-6xl flex-1 px-5 py-12 outline-hidden md:py-20">
        {children}
      </main>
      <footer className="border-t border-border py-6 text-center text-sm text-muted-foreground">
        © {t.siteName} · {t.ui.footer}
      </footer>
    </div>
  );
}
