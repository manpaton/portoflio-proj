import { useEffect } from "react";
import { useParams } from "@tanstack/react-router";
import { content, isLang, type Lang } from "@/i18n/content";

export function useLang(): { lang: Lang; t: (typeof content)[Lang] } {
  const params = useParams({ strict: false }) as { lang?: string };
  const lang: Lang = params.lang && isLang(params.lang) ? params.lang : "en";
  // Keep <html lang> in sync on the client (static hosting has no server rendering).
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  return { lang, t: content[lang] };
}
